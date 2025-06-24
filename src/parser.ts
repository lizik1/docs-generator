import Token from "./token";
import TokenType, { tokenTypesList, tokenNames } from "./token-type";
import { Node, BlockNode, DescriptionNode, ScopeNameNode, QmlPropertyNode, ReferenceNode, SeeAlsoNode, TextNode, LeftBracketNode, RightBracketNode, QmlSignalNode, FullObjectNameNode, TypeNode, NameNode, NoteNode, GroupNode, QmlMethodNode, QmlTypeNode, Sections2Node, Section2Node, BriefNode, Sections1Node, InheritsfNode, InQmlModuleNode, InGroupNode } from "./AST/node";


export const linksMap: { [key: string]: { name: string, scope?: string, type: string, lb: string | null, rb: string | null } } = {};
const linksTypes = {
    property: 'prop',
    method: 'method',
    signal: 'signal'
}

export default class Parser {
    tokens: Token[];
    pos: number = 0;
    scope: any = {};
    root: Node;

    constructor(tokens: Token[], libName: string) {
        this.tokens = tokens;
        this.root = new Node('root', libName);
    }

    skipSpace(): void {
        while (this.pos < this.tokens.length && this.tokens[this.pos].type.name === tokenNames.space) {
            this.pos++;
        }
    }

    match(...expected: TokenType[]): Token | null {
        this.skipSpace();
        if (this.pos < this.tokens.length) {
            const currentToken = this.tokens[this.pos];
            if (expected.find(type => type.name === currentToken.type.name)) {
                this.pos += 1;
                return currentToken;
            }
        }
        return null;

    }

    require(...expected: TokenType[]): Token {
        this.skipSpace();
        const token = this.match(...expected);
        if (!token) {
            throw new Error(`На позиции ${this.pos} ожидается ${expected[0].name}`)
        }

        return token;
    }

    isTokenAllowed(token: Token): boolean {
        return (
            token.type.name === tokenNames.c ||
            token.type.name === tokenNames.l ||
            token.type.name === tokenNames.image ||
            token.type.name === tokenNames.qml ||
            token.type.name === tokenNames.endqml
        );
    }

    parse(): Node {
        while (this.pos < this.tokens.length) {
            const token = this.tokens[this.pos];
            if (token.type.name === tokenNames.blockStart) {
                const blockNode = this.parseBlock();
                this.root.addChild(blockNode);
            } else {
                this.pos++;
            }
        }
        return this.root;
    }

    parseBlock(): BlockNode {
        this.require(tokenTypesList.blockStart);
        const blockNode = new BlockNode();
        let groupNode = null;
        let sections1Node = new Sections1Node();
        let sections2Node = new Sections2Node();
        while (this.pos < this.tokens.length) {
            const token = this.tokens[this.pos];

            if (token.type.name === tokenNames.blockEnd) {
                this.pos++;
                break;
            }

            if (token.type.name === tokenNames.space) {
                this.pos++;
                continue;
            }

            if (token.type.name === tokenNames.qmlProperty) {
                const { qmlPropertyNode, group } = this.parseQmlProperty();
                if (group) {
                    if (!groupNode) {
                        groupNode = new GroupNode(group);
                        blockNode.addChild(groupNode);
                        linksMap[`${groupNode.value}`] = { name: `${groupNode.value}`, type: linksTypes.property, lb: null, rb: null };
                    }
                    groupNode.addChild(qmlPropertyNode);
                } else {
                    blockNode.addChild(qmlPropertyNode);
                }
            }

            if (token.type.name === tokenNames.qmlSignal) {
                const { qmlSignalNode, group } = this.parseQmlSignal();
                if (group) {
                    if (!groupNode) {
                        groupNode = new GroupNode(group);
                        blockNode.addChild(groupNode);
                        linksMap[`${groupNode.value}`] = { name: `${groupNode.value}`, type: linksTypes.signal, lb: null, rb: null };
                    }
                    groupNode.addChild(qmlSignalNode);
                } else {
                    blockNode.addChild(qmlSignalNode);
                }
            }

            if (token.type.name === tokenNames.qmlMethod) {
                const { qmlMethodNode, group } = this.parseQmlMethod();
                if (group) {
                    if (!groupNode) {
                        groupNode = new GroupNode(group);
                        blockNode.addChild(groupNode);
                        linksMap[`${groupNode.value}`] = { name: `${groupNode.value}`, type: linksTypes.method, lb: null, rb: null };
                    }
                    groupNode.addChild(qmlMethodNode);
                } else {
                    blockNode.addChild(qmlMethodNode);
                }
            }


            else if (token.type.name === tokenNames.sa) {
                const seeAlsoNode = this.parseSeeAlso();
                blockNode.addChild(seeAlsoNode);
            }


            else if (!token.text.startsWith('\\') || this.isTokenAllowed(token)) {
                const descriptionNode = this.parseDescription();
                blockNode.addChild(descriptionNode);
            }
            else if (token.type.name === tokenNames.note) {
                const noteNode = this.parseNote();
                blockNode.addChild(noteNode);
            }

            else if (token.type.name === tokenNames.qmlType) {
                const qmlTypeNode = this.parseQmlType();
                blockNode.addChild(qmlTypeNode);
            }

            else if (token.type.name === tokenNames.inherits) {
                const inheritsfNode = this.parseInherits();
                blockNode.addChild(inheritsfNode);
            }

            else if (token.type.name === tokenNames.inQmlModule) {
                const inQmlModuleNode = this.parseInQmlModule();
                blockNode.addChild(inQmlModuleNode);
            }

            else if (token.type.name === tokenNames.inGroup) {
                const inGroupNode = this.parseInGroup();
                blockNode.addChild(inGroupNode);
            }

            else if (token.type.name === tokenNames.brief) {
                const briefNode = this.parseBrief();
                blockNode.addChild(briefNode);
            }

            else if (token.type.name === tokenNames.section2) {
                const section2Node = this.parseSection2();
                sections2Node.addChild(section2Node);
                blockNode.addChild(sections2Node);

            }

            // пока пропускаем то, что не знаем
            else {
                this.pos++;
            }
        }

        return blockNode;
    }

    parseInherits() {
        this.require(tokenTypesList.inherits);
        const inheritsNode = new InheritsfNode();
        const fullObjectNameNode = new FullObjectNameNode();
        const objectName = this.require(tokenTypesList.word);

        fullObjectNameNode.addChild(new NameNode(objectName.text));
        inheritsNode.addChild(fullObjectNameNode);
        return inheritsNode;
    }

    parseInQmlModule() {
        this.require(tokenTypesList.inQmlModule);
        const inQmlModuleNode = new InQmlModuleNode();
        const fullObjectNameNode = new FullObjectNameNode();
        const objectName = this.require(tokenTypesList.word);

        fullObjectNameNode.addChild(new NameNode(objectName.text));
        inQmlModuleNode.addChild(fullObjectNameNode);
        return inQmlModuleNode;
    }

    parseInGroup() {
        this.require(tokenTypesList.inGroup);
        const inGroupNode = new InGroupNode();
        const fullObjectNameNode = new FullObjectNameNode();
        const objectName = this.require(tokenTypesList.word);

        fullObjectNameNode.addChild(new NameNode(objectName.text));
        inGroupNode.addChild(fullObjectNameNode);
        return inGroupNode;
    }

    parseQmlType(): QmlTypeNode {
        this.require(tokenTypesList.qmlType);
        const qmlTypeNode = new QmlTypeNode();

        const fullObjectNameNode = new FullObjectNameNode();
        const objectName = this.require(tokenTypesList.word);

        fullObjectNameNode.addChild(new NameNode(objectName.text));
        qmlTypeNode.addChild(fullObjectNameNode);

        return qmlTypeNode;
    }

    parseBrief(): BriefNode {
        this.require(tokenTypesList.brief);
        const briefNode = new BriefNode();
        while (this.pos < this.tokens.length) {
            const token = this.tokens[this.pos];
            if (this.isTokenAllowed(token)) {
                this.pos++;
                briefNode.addChild(new TextNode(token.type.name, token.text));
                continue;
            }
            else if ((token.text.startsWith('\\')) || token.type.name === tokenNames.blockEnd || token.text.startsWith('\n')) {
                break;
            }
            briefNode.addChild(new TextNode(token.type.name, token.text));
            this.pos++;
        }
        return briefNode;
    }

    parseSection2(): Sections2Node {
        this.require(tokenTypesList.section2);
        const section2Node = new Section2Node();
        const nameParts = [];
        let token = this.tokens[this.pos]
        while (true) {
            token = this.tokens[this.pos]

            if (token.text.startsWith('\n')) {
                break
            }
            nameParts.push(token.text);
            this.pos++;
        }

        const fullObjectNameNode = new FullObjectNameNode();
        const objectName = nameParts.join('').trim();
        fullObjectNameNode.addChild(new NameNode(objectName));
        section2Node.addChild(fullObjectNameNode);

        if (!token.text.startsWith('\\') || this.isTokenAllowed(token)) {
            const descriptionNode = this.parseDescription();
            section2Node.addChild(descriptionNode);
        }
        return section2Node;
    }


    parseQmlMethod(): { qmlMethodNode: QmlMethodNode, group: string | null } {
        let group = null;
        this.require(tokenTypesList.qmlMethod);
        const qmlMethodNode = new QmlMethodNode();

        const fullObjectNameNode = new FullObjectNameNode();
        const scopeName = this.require(tokenTypesList.word);

        this.require(tokenTypesList.scopeResolution);

        const objectName = this.require(tokenTypesList.word);

        const propertyGroupAndName = objectName.text.split('.')
        if (propertyGroupAndName.length > 1) {
            group = propertyGroupAndName[0];
        }

        fullObjectNameNode.addChild(new ScopeNameNode(scopeName.text));
        fullObjectNameNode.addChild(new NameNode(objectName.text));

        // добавляем ссылку на этот блок
        linksMap[`${scopeName.text}::${objectName.text}`] = { name: `${objectName.text}`, scope: `${scopeName.text}`, type: linksTypes.method, lb: null, rb: null };


        const lb = this.require(tokenTypesList.lb);

        // как обрабатывается параметр функции, может ли что-то быть в скобках
        if (lb) {
            fullObjectNameNode.addChild(new LeftBracketNode(lb.text))
            const rb = this.require(tokenTypesList.rb);
            fullObjectNameNode.addChild(new RightBracketNode(rb.text))
            linksMap[`${scopeName.text}::${objectName.text}`].lb = lb.text;
            linksMap[`${scopeName.text}::${objectName.text}`].rb = rb.text;

            // добавляем ссылку на этот блок
        }

        qmlMethodNode.addChild(fullObjectNameNode);

        return { qmlMethodNode, group };
    }

    parseQmlSignal(): { qmlSignalNode: QmlSignalNode, group: string | null } {
        let group = null;
        this.require(tokenTypesList.qmlSignal);
        const qmlSignalNode = new QmlSignalNode();

        const fullObjectNameNode = new FullObjectNameNode();
        const scopeName = this.require(tokenTypesList.word);

        this.require(tokenTypesList.scopeResolution);

        const objectName = this.require(tokenTypesList.word);


        const propertyGroupAndName = objectName.text.split('.')
        if (propertyGroupAndName.length > 1) {
            group = propertyGroupAndName[0];
        }

        fullObjectNameNode.addChild(new ScopeNameNode(scopeName.text));
        fullObjectNameNode.addChild(new NameNode(objectName.text));

        linksMap[`${scopeName.text}::${objectName.text}`] = { name: `${objectName.text}`, scope: `${scopeName.text}`, type: linksTypes.method, lb: null, rb: null };

        const lb = this.require(tokenTypesList.lb);
        // как обрабатывается параметр функции, может ли что-то быть в скобках
        if (lb) {
            fullObjectNameNode.addChild(new LeftBracketNode(lb.text))
            const rb = this.require(tokenTypesList.rb);
            fullObjectNameNode.addChild(new RightBracketNode(rb.text))
            linksMap[`${scopeName.text}::${objectName.text}`].lb = lb.text;
            linksMap[`${scopeName.text}::${objectName.text}`].rb = rb.text;
        }

        qmlSignalNode.addChild(fullObjectNameNode);

        return { qmlSignalNode, group };
    }

    parseQmlProperty(): { qmlPropertyNode: QmlPropertyNode, group: string | null } {

        let group = null;

        this.require(tokenTypesList.qmlProperty);
        const qmlPropertyNode = new QmlPropertyNode();

        const typeToken = this.match(tokenTypesList.word);
        if (typeToken) {
            qmlPropertyNode.addChild(new TypeNode(typeToken.text));
        }

        const fullObjectNameNode = new FullObjectNameNode();
        const scopeName = this.require(tokenTypesList.word);

        this.require(tokenTypesList.scopeResolution);

        const objectName = this.require(tokenTypesList.word);

        const propertyGroupAndName = objectName.text.split('.')
        if (propertyGroupAndName.length > 1) {
            group = propertyGroupAndName[0];
        }


        fullObjectNameNode.addChild(new ScopeNameNode(scopeName.text));
        fullObjectNameNode.addChild(new NameNode(objectName.text));
        if (group) {
            fullObjectNameNode.addChild(new GroupNode(group))
        }

        qmlPropertyNode.addChild(fullObjectNameNode);

        // добавляем ссылку на этот блок
        linksMap[`${scopeName.text}::${objectName.text}`] = { name: `${objectName.text}`, scope: `${scopeName.text}`, type: linksTypes.property, lb: null, rb: null };

        return { qmlPropertyNode, group };
    }

    parseSeeAlso(): SeeAlsoNode {
        this.require(tokenTypesList.sa);
        const seeAlsoNode = new SeeAlsoNode();

        while (this.pos < this.tokens.length) {
            const referenceNode = this.parseReference();
            seeAlsoNode.addChild(referenceNode);

            const commaToken = this.match(tokenTypesList.punctuationMarks);
            if (!commaToken || commaToken.text !== ',') {
                break;
            }
        }

        return seeAlsoNode;
    }

    parseNote(): NoteNode {
        this.require(tokenTypesList.note);

        const noteNode = new NoteNode();

        while (this.pos < this.tokens.length) {
            const token = this.tokens[this.pos];
            if (this.isTokenAllowed(token)) {
                this.pos++;
                noteNode.addChild(new TextNode(token.type.name, token.text));

                continue;
            }
            else if ((token.text.startsWith('\\')) || token.type.name === tokenNames.blockEnd) {
                break;
            }
            else if (noteNode.children.length === 0 && token.type.name === tokenNames.space) {
                this.pos++;
                continue;
            }

            this.pos++;
            noteNode.addChild(new TextNode(token.type.name, token.text));
        }

        return noteNode;
    }

    parseReference(): ReferenceNode {
        const referenceNode = new ReferenceNode();

        const scopeName = this.match(tokenTypesList.word);
        const fullPropertyNameNode = new FullObjectNameNode();

        if (scopeName) {
            fullPropertyNameNode.addChild(new ScopeNameNode(scopeName.text));

            if (this.match(tokenTypesList.scopeResolution)) {
                const propertyName = this.require(tokenTypesList.word);
                const propertyNameNode = new NameNode(propertyName.text);

                const lb = this.match(tokenTypesList.lb);
                if (lb) {
                    propertyNameNode.addChild(new LeftBracketNode(lb.text))
                    const rb = this.require(tokenTypesList.rb);
                    propertyNameNode.addChild(new RightBracketNode(rb.text))

                }
                fullPropertyNameNode.addChild(propertyNameNode);
            }
        }

        referenceNode.addChild(fullPropertyNameNode);
        return referenceNode;
    }


    parseDescription(): DescriptionNode {
        const descriptionNode = new DescriptionNode();
        while (this.pos < this.tokens.length) {
            const token = this.tokens[this.pos];
            if (this.isTokenAllowed(token)) {
                this.pos++;
                descriptionNode.addChild(new TextNode(token.type.name, token.text));
                continue;
            }
            else if ((token.text.startsWith('\\')) || token.type.name === tokenNames.blockEnd) {
                break;
            }
            // else if (descriptionNode.children.length === 0 && token.type.name === tokenNames.space) {
            //     this.pos++;
            //     continue;
            // }
            descriptionNode.addChild(new TextNode(token.type.name, token.text));
            this.pos++;
        }
        return descriptionNode;
    }
}