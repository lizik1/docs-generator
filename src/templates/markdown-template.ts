import { DescriptionNode, Node, nodeNames, TextNode } from "../AST/node";
import { dedent } from "../lib";
import { ObjectType, Object } from "../types";
import { extractMethods } from "./extract-methods";
import { extractProperties } from "./extract-properties";
import { extractSignals } from "./extract-signals";
import { linksMap } from "../parser";
import { tokenNames } from "../token-type";

const propsKeys = {
    qmlProperties: "qmlProperties",
    qmlSignals: "qmlSignals",
    qmlMethods: "qmlMethods"

};

// класс для записи данных в md
export default class MarkdownTemplate {
    tree: Node;

    constructor(tree: Node) {
        this.tree = tree;
    }

    createMarkdown() {
        const props: { [key: string]: any } = {};
        const propertiesLst = extractProperties(this.tree);
        const signalsLst = extractSignals(this.tree);
        const methodsLst = extractMethods(this.tree);

        propertiesLst ? props[propsKeys.qmlProperties] = propertiesLst : {};
        signalsLst ? props[propsKeys.qmlSignals] = signalsLst : {};
        methodsLst ? props[propsKeys.qmlMethods] = methodsLst : {};

        return this.insertIntoTemplate(props)
    }

    insertIntoTemplate(props: { [key: string]: any }): string {
        return (
            [
                props.qmlProperties && this.renderQmlPropertyContents(props.qmlProperties).trim() ? this.renderQmlPropertyContents(props.qmlProperties).trim() : null,
                props.qmlSignals && this.renderSignalsContents(props.qmlSignals).trim() ? this.renderSignalsContents(props.qmlSignals).trim() : null,
                props.qmlMethods && this.renderMethodsContents(props.qmlMethods).trim() ? this.renderMethodsContents(props.qmlMethods).trim() : null,
                props.qmlProperties && this.renderQmlPropertyDescription(props.qmlProperties) ? this.renderQmlPropertyDescription(props.qmlProperties).trim() : null,
                props.qmlSignals && this.renderSignalsDescription(props.qmlSignals) ? this.renderSignalsDescription(props.qmlSignals).trim() : null,
                props.qmlMethods && this.renderMethodsDescription(props.qmlMethods) ? this.renderMethodsDescription(props.qmlMethods).trim() : null
            ]
                .filter(Boolean)
                .join('\n\n')
        );
    }

    renderSignalsContents(signalsLst: ObjectType[]): String {
        let signalsContents = `## Сигналы { #signals } `.trim() + '\n'
        signalsContents += signalsLst.map((signal) => {
            if (signal.group) {
                const groupLink = linksMap[`${signal.group}`]
                return (
                    `* ${this.renderLinks(groupLink.name, null, groupLink.type)}` + `\n` +
                    `${signal.objects.map((object: Object) => {
                        const link = linksMap[`${object.scope}::${object.name}`]
                        return (`\t* ${this.renderLinks(link.name, null, link.type, link.lb ? link.lb : '', link.rb ? link.rb : '')} : ${object.type}`)
                    }).join("\n")
                    } `
                )
            }
            else {
                const link = linksMap[`${signal.objects[0].scope}::${signal.objects[0].name}`]
                return (
                    `* ${this.renderLinks(link.name, null, link.type, link.lb ? link.lb : '', link.rb ? link.rb : '')}`
                );
            }
        }
        ).join("\n");

        return signalsContents;
    }

    renderSignalsDescription(signalsLst: ObjectType[]): String {
        let signalsDescription = `## Описание сигналов { #описание-сигналов } \n`
        signalsDescription += signalsLst.map((signal) => {
            const objName = signal.objects[0].name;
            const lb = signal.objects[0].lb || '';
            const rb = signal.objects[0].rb || '';
            const link = linksMap[`${signal.objects[0].scope}::${signal.objects[0].name}`]
            return `\`\`\`qml { ${this.renderAnchor(link.name, link.type)} }\n` +
                `${objName}${lb}${rb}\n` +
                `\`\`\`` + '\n' +
                `${signal.description ? this.renderText(signal.description).trimEnd() + '\n' : ''}` +
                `${signal.note ? '**Примечание.** ' + this.renderText(signal.note).trimEnd() + '\n' : ''}` +
                `${signal.sa ? '**См.также** ' + this.renderSeeAlso(signal.sa).trimEnd() + '\n' : ''}`
        }).join("\n")
        return signalsDescription;
    }

    renderMethodsContents(methodsLst: ObjectType[]): String {
        let methodContents = `## Методы { #methods } `.trim() + '\n'
        methodContents += methodsLst.map((method) => {
            if (method.group) {
                const groupLink = linksMap[`${method.group}`]
                return (
                    `* ${this.renderLinks(groupLink.name, null, groupLink.type)}` + `\n` +
                    `${method.objects.map((object: Object) => {
                        const link = linksMap[`${object.scope}::${object.name}`]
                        return (`\t* ${this.renderLinks(link.name, null, link.type, link.lb ? link.lb : '', link.rb ? link.rb : '')} : ${object.type}`)
                    }).join("\n")
                    } `
                )
            }
            else {
                const link = linksMap[`${method.objects[0].scope}::${method.objects[0].name}`]
                return (
                    `* ${this.renderLinks(link.name, null, link.type, link.lb ? link.lb : '', link.rb ? link.rb : '')}`
                );
            }
        }
        ).join("\n");
        return methodContents;
    }

    renderMethodsDescription(methodsLst: ObjectType[]): String {
        let methodsDescription = `## Описание методов { #описание-методов } \n`
        methodsDescription += methodsLst.map((method) => {
            const objName = method.objects[0].name;
            const lb = method.objects[0].lb || '';
            const rb = method.objects[0].rb || '';
            const link = linksMap[`${method.objects[0].scope}::${method.objects[0].name}`]
            return `\`\`\`qml { ${this.renderAnchor(link.name, link.type)} }\n` +
                `${objName}${lb}${rb}\n` +
                `\`\`\`\n` +
                `${method.description ? this.renderText(method.description).trimEnd() + '\n' : ''}` +
                `${method.note ? '**Примечание.** ' + this.renderText(method.note).trimEnd() + '\n' : ''}` +
                `${method.sa ? '**См.также** ' + this.renderSeeAlso(method.sa).trimEnd() + '\n' : ''}`
        }).join("\n");
        return methodsDescription;
    }


    renderQmlPropertyContents(propertiesLst: ObjectType[]): String {
        let propertiesAnnotation = `## Свойства { #properties } `.trim() + '\n'
        propertiesAnnotation += propertiesLst.map((property) => {
            if (property.group) {
                const groupLink = linksMap[`${property.group}`]
                return (
                    `* ${this.renderLinks(groupLink.name, null, groupLink.type)}` + `\n` +
                    `${property.objects.map((object: Object) => {
                        const link = linksMap[`${object.scope}::${object.name}`]
                        return (`\t* ${this.renderLinks(link.name, null, link.type)} : ${object.type}`)
                    }).join("\n")
                    } `
                )
            }
            else {
                const link = linksMap[`${property.objects[0].scope}::${property.objects[0].name}`]
                return (
                    `* ${this.renderLinks(link.name, null, link.type)} : ${property.objects[0].type} `
                );
            }
        }
        ).join("\n");
        return propertiesAnnotation;
    }

    renderQmlPropertyDescription(properties_list: ObjectType[]): String {
        let propertiesDescription = `## Описание свойств { #описание-свойств } \n`
        propertiesDescription += properties_list.map((prop) => {
            const objName = prop.objects[0].name;
            const objType = prop.objects[0].type;
            const link = linksMap[`${prop.objects[0].scope}::${prop.objects[0].name}`]
            return `\`\`\`qml { ${this.renderAnchor(link.name, link.type)} }\n` +
                `${objName} : ${objType}\n` +
                `\`\`\``.trim() + '\n' +
                `${prop.description ? this.renderText(prop.description).trimEnd() + '\n' : ''}` +
                `${prop.note ? '**Примечание.** ' + this.renderText(prop.note).trimEnd() + '\n' : ''}` +
                `${prop.sa ? '**См.также** ' + this.renderSeeAlso(prop.sa).trimEnd() + '\n' : ''}`
        }).join("\n")
        return propertiesDescription;
    }

    renderSeeAlso(saNode: Node) {
        const linksArray: string[] = [];
        saNode.children.forEach((ref) => {
            const name = ref.children?.find(c => c.type === nodeNames.fullObjectName)?.children?.find(c => c.type === nodeNames.nameNode)?.value ?? null;
            const scope = ref.children?.find(c => c.type === nodeNames.fullObjectName)?.children?.find(c => c.type === nodeNames.scopeNameNode)?.value ?? null;
            const link = linksMap[`${scope}::${name}`]
            if (link) {
                linksArray.push(this.renderLinks(link.name, link.scope ?? null, link.type))
            }
        })
        return linksArray.join(', ');;
    }

    renderLinks(linkName: string, scope: string | null, type: string, ...params: string[]) {
        return `[${scope ? scope + '::' : ''}${linkName}${params.join('')}](#${linkName}-${type})`
    }

    renderAnchor(linkName: string, type: string, ...params: string[]) {
        return `#${linkName}-${type}`

    }

    renderText(text: Node) {
        let procText = '';
        let pos = 0;
        const textLength = text.children.length ?? 0
        while (pos < textLength) {
            let currentWord = text.children[pos]
            if (currentWord.type == tokenNames.c) {
                pos++;
                currentWord = text.children[pos]
                // пропускам пробелы
                while (pos < textLength && currentWord.type == tokenNames.space) {
                    pos++;
                    currentWord = text.children[pos]
                }
                procText += "`" + currentWord.value + "`";
            }
            else if (currentWord.type == tokenNames.scopeResolution) {
                // нужно ли делать ссылку объект, если он находится уже в области, на которую ссылаемся. Пример, ссылки в iconContainer.
                const scope = text.children[pos - 1].value;
                const scopeResolution = currentWord.value;
                pos++;
                currentWord = text.children[pos]

                const link = linksMap[`${scope}${scopeResolution}${currentWord.value}`] ?? null
                if (link) {
                    const { name, scope: linkScope, type } = link;
                    procText = procText.split(' ').slice(0, -1).join(' ') + ' ';
                    procText += this.renderLinks(name, linkScope ?? null, type);
                }
            }
            else {
                procText += currentWord.value;
            }
            pos++;
        }
        return dedent(procText);
    }

}


