import Token from "./token";
import TokenType, { tokenNames, tokenTypesList } from "./token-type";
import { LinksMapType } from "./types";
import { Node, nodeNames } from "./AST/node";

export const linksMap: LinksMapType = {};

/**
 * Типы ссылок
 */
const linksTypes = {
  property: "prop",
  method: "method",
  signal: "signal",
};

/**
 * класс для преобразования токенов в дерево
 *
 * @field pos - позиция обрабатываемого токена
 * @filed root - кореневой узел
 * @param tokens - список токенов
 * @param libName - название библиотеки
 * @param filePath - путь к файлу
 */
export default class Parser {
  private pos: number = 0;
  private root: Node;

  constructor(
    private tokens: Token[],
    private libName: string,
    private filePath: string,
  ) {
    this.root = new Node("root", libName);
  }

  /**
   * Метод для пропуска пробелов
   */
  private skipSpace(): void {
    while (this.pos < this.tokens.length && this.tokens[this.pos].type.name === tokenNames.space) {
      this.pos++;
    }
  }

  /**
   * Метод для сопоставления токенов
   *
   * @param expected - ожидаемый тип
   */
  private match(...expected: TokenType[]): Token | null {
    this.skipSpace();
    if (this.pos < this.tokens.length) {
      const currentToken = this.tokens[this.pos];
      if (expected.find((type) => type.name === currentToken.type.name)) {
        this.pos += 1;
        return currentToken;
      }
    }
    return null;
  }

  /**
   * Метод для требования токена
   *
   * @param expected - ожидаемый тип
   */
  private require(...expected: TokenType[]): Token {
    this.skipSpace();
    const token = this.match(...expected);
    if (!token) {
      throw new Error(`На позиции ${this.pos} ожидается ${expected[0].name} [${this.filePath}]`);
    }

    return token;
  }

  /**
   * Метод для обозначения токенов, которые могут встречаться в тексте
   *
   * @param token - токен
   */
  private isTokenAllowed(token: Token): boolean {
    return token.type.name === tokenNames.value;
  }

  /**
   * Метод для парсинга дерева
   */
  public parse(): Node {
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

  /**
   * Метод для парсинга блока
   */
  private parseBlock(): Node {
    this.require(tokenTypesList.blockStart);
    const blockNode = new Node(nodeNames.block);
    let groupNode = null;
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.blockEnd) {
        this.pos++;
        break;
      } else if (token.type.name === tokenNames.space) {
        this.pos++;
        continue;
      } else if (token.type.name === tokenNames.qmlProperty) {
        const { qmlPropertyNode, group } = this.parseQmlProperty();
        if (group) {
          if (!groupNode) {
            groupNode = new Node(nodeNames.groupNode, group);
            blockNode.addChild(groupNode);
            linksMap[`${groupNode.value}`] = {
              target: `${groupNode.value}`,
              desc: `${groupNode.value}`,
              type: linksTypes.property,
              lb: null,
              rb: null,
              args: null,
            };
          }
          groupNode.addChild(qmlPropertyNode);
        } else {
          blockNode.addChild(qmlPropertyNode);
        }
      } else if (token.type.name === tokenNames.qmlSignal) {
        const { qmlSignalNode, group } = this.parseQmlSignal();
        if (group) {
          if (!groupNode) {
            groupNode = new Node(nodeNames.groupNode, group);
            blockNode.addChild(groupNode);
            linksMap[`${groupNode.value}`] = {
              target: `${groupNode.value}`,
              desc: `${groupNode.value}`,
              type: linksTypes.signal,
              lb: null,
              rb: null,
              args: null,
            };
          }
          groupNode.addChild(qmlSignalNode);
        } else {
          blockNode.addChild(qmlSignalNode);
        }
      } else if (token.type.name === tokenNames.qmlAttachedProperty) {
        const { qmlAttachedPropertyNode, group } = this.parseQmlAttachedProperty();
        if (group) {
          if (!groupNode) {
            groupNode = new Node(nodeNames.groupNode, group);
            blockNode.addChild(groupNode);
            linksMap[`${groupNode.value}`] = {
              target: `${groupNode.value}`,
              desc: `${groupNode.value}`,
              type: linksTypes.method,
              lb: null,
              rb: null,
              args: null,
            };
          }
          groupNode.addChild(qmlAttachedPropertyNode);
        } else {
          blockNode.addChild(qmlAttachedPropertyNode);
        }
      } else if (token.type.name === tokenNames.qmlMethod) {
        const { qmlMethodNode, group } = this.parseQmlMethod();
        if (group) {
          if (!groupNode) {
            groupNode = new Node(nodeNames.groupNode, group);
            blockNode.addChild(groupNode);
            linksMap[`${groupNode.value}`] = {
              target: `${groupNode.value}`,
              desc: `${groupNode.value}`,
              type: linksTypes.method,
              lb: null,
              rb: null,
              args: null,
            };
          }
          groupNode.addChild(qmlMethodNode);
        } else {
          blockNode.addChild(qmlMethodNode);
        }
      } else if (token.type.name === tokenNames.qmlAttachedMethod) {
        const { qmlAttachedMethodNode, group } = this.parseQmlAttachedMethod();
        if (group) {
          if (!groupNode) {
            groupNode = new Node(nodeNames.groupNode, group);
            blockNode.addChild(groupNode);
            linksMap[`${groupNode.value}`] = {
              target: `${groupNode.value}`,
              desc: `${groupNode.value}`,
              type: linksTypes.method,
              lb: null,
              rb: null,
              args: null,
            };
          }
          groupNode.addChild(qmlAttachedMethodNode);
        } else {
          blockNode.addChild(qmlAttachedMethodNode);
        }
      } else if (token.type.name === tokenNames.sa) {
        const seeAlsoNode = this.parseSeeAlso();
        blockNode.addChild(seeAlsoNode);
      } else if (!token.text.startsWith("\\") || this.isTokenAllowed(token)) {
        const descriptionNode = this.parseDescription();
        blockNode.addChild(descriptionNode);
      } else if (token.type.name === tokenNames.note) {
        const noteNode = this.parseNote();
        blockNode.addChild(noteNode);
      } else if (token.type.name === tokenNames.qmlType) {
        const qmlTypeNode = this.parseQmlType();
        blockNode.addChild(qmlTypeNode);
      } else if (token.type.name === tokenNames.inherits) {
        const inheritsNode = this.parseInherits();
        blockNode.addChild(inheritsNode);
      } else if (token.type.name === tokenNames.page) {
        const pageNode = this.parsePage();
        blockNode.addChild(pageNode);
      } else if (token.type.name === tokenNames.qmlModule) {
        const qmlModuleNode = this.parseQmlModule();
        blockNode.addChild(qmlModuleNode);
      } else if (token.type.name === tokenNames.annotatedList) {
        const annotatedListNode = this.parseAnnotatedList();
        blockNode.addChild(annotatedListNode);
      } else if (token.type.name === tokenNames.startPage) {
        const startPageNode = this.parseStartPage();
        blockNode.addChild(startPageNode);
      } else if (token.type.name === tokenNames.title) {
        const titleNode = this.parseTitle();
        blockNode.addChild(titleNode);
      } else if (token.type.name === tokenNames.inQmlModule) {
        const inQmlModuleNode = this.parseInQmlModule();
        blockNode.addChild(inQmlModuleNode);
      } else if (token.type.name === tokenNames.inGroup) {
        const inGroupNode = this.parseInGroup();
        blockNode.addChild(inGroupNode);
      } else if (token.type.name === tokenNames.brief) {
        const briefNode = this.parseBrief();
        blockNode.addChild(briefNode);
      } else if (token.type.name === tokenNames.section1) {
        const section1Node = this.parseSection1();
        blockNode.addChild(section1Node);
      } else if (token.type.name === tokenNames.section2) {
        const section2Node = this.parseSection2();
        blockNode.addChild(section2Node);
      }

      // пока пропускаем то, что не знаем
      else {
        this.pos++;
      }
    }

    return blockNode;
  }

  /**
   * Метод для парсинга inherits
   */
  private parseInherits() {
    this.require(tokenTypesList.inherits);
    const inheritsNode = new Node(nodeNames.inherits);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    inheritsNode.addChild(fullObjectNameNode);
    return inheritsNode;
  }

  /**
   * Метод для парсинга inQmlModule
   */
  private parseInQmlModule() {
    this.require(tokenTypesList.inQmlModule);
    const inQmlModuleNode = new Node(nodeNames.inqmlmodule);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    inQmlModuleNode.addChild(fullObjectNameNode);
    return inQmlModuleNode;
  }

  /**
   * Метод для парсинга inGroup
   */
  private parseInGroup() {
    this.require(tokenTypesList.inGroup);
    const inGroupNode = new Node(nodeNames.ingroup);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    inGroupNode.addChild(fullObjectNameNode);
    return inGroupNode;
  }

  /**
   * Метод для парсинга QmlType
   */
  private parseQmlType(): Node {
    this.require(tokenTypesList.qmlType);
    const qmlTypeNode = new Node(nodeNames.qmlType);

    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    qmlTypeNode.addChild(fullObjectNameNode);

    return qmlTypeNode;
  }

  /**
   * Метод для парсинга списка
   */

  private parseList(): Node {
    const list = this.require(tokenTypesList.list);
    const listNode = new Node(nodeNames.list, list.text);

    const value = this.tokens[this.pos];
    if (!this.conditionTextStartsWithN(value)) {
      const numberingValue = this.require(tokenTypesList.word);
      const numberingNode = new Node(nodeNames.numbering, numberingValue.text);
      listNode.addChild(numberingNode);
    }
    this.skipSpace();

    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.li) {
        const liNode = new Node(nodeNames.li, token.text);
        const liValue = this.parseLi();
        liNode.addChild(liValue);
        listNode.addChild(liNode);
      } else if (token.type.name === tokenNames.endlist) {
        this.pos++;
        break;
      }
    }
    return listNode;
  }

  private parseLi(): Node {
    this.require(tokenTypesList.li);
    const liValue = new Node(nodeNames.text);
    this.parseText(
      liValue,
      (token) => token.type.name === tokenNames.endlist || token.type.name === tokenNames.li,
    );
    return liValue;
  }

  /**
   * Метод для парсинга кода
   * @param endToken
   * @returns
   */
  private parseCode(endToken: string) {
    const params = {
      endQml: {
        tokenType: tokenNames.qml,
        nodeName: nodeNames.qmlCode,
        condition: this.conditionTokenTypeIsEndqml,
      },
      endCode: {
        tokenType: tokenNames.code,
        nodeName: nodeNames.cppCode,
        condition: this.conditionTokenTypeIsEndcode,
      },
    };

    const token = this.tokens[this.pos];
    const code = params[endToken as keyof typeof params];

    this.require(tokenTypesList[code.tokenType as keyof typeof tokenTypesList]);

    const codeNode = this.parseText(new Node(code.nodeName, token.text), code.condition);
    // if (code.tokenType === tokenNames.code) {
    //   console.log(codeNode);
    // }
    return codeNode;
  }

  /**
   * Условие, что токен начинается с \n
   */
  private conditionTextStartsWithN = (token: Token) => token.text.includes("\n");

  /**
   * Условие, что у токена тип endqml
   */
  private conditionTokenTypeIsEndqml = (token: Token) => token.type.name === tokenNames.endQml;

  /**
   * Условие, что у токена тип endcode
   */
  private conditionTokenTypeIsEndcode = (token: Token) => token.type.name === tokenNames.endCode;

  /**
   * Метод для парсинга brief
   */
  private parseBrief(): Node {
    this.require(tokenTypesList.brief);
    const briefNode = this.parseText(new Node(nodeNames.brief), this.conditionTextStartsWithN);
    return briefNode;
  }

  /**
   * Метод для парсинга section1
   */
  private parseSection1(): Node {
    const nameParts = [];
    const token = this.tokens[this.pos];
    const section1Node = new Node(nodeNames.section1, token.text);
    this.require(tokenTypesList.section1);

    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];

      if (token.text.startsWith("\n")) {
        break;
      }
      nameParts.push(token.text);
      this.pos++;
    }

    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = nameParts.join("").trim();
    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName));

    linksMap[`${objectName.split(" ").join("-").toLowerCase()}`] = {
      target: `${objectName.split(" ").join("-").toLowerCase()}`,
      desc: `${objectName}`,
      scope: null,
      type: null,
      lb: null,
      rb: null,
      args: null,
    };

    section1Node.addChild(fullObjectNameNode);

    const descriptionNode = this.parseDescription();
    section1Node.addChild(descriptionNode);

    return section1Node;
  }

  /**
   * Метод для парсинга section2
   */
  private parseSection2(): Node {
    this.require(tokenTypesList.section2);
    const section2Node = new Node(nodeNames.section2);
    const nameParts = [];
    let token = this.tokens[this.pos];
    while (true) {
      token = this.tokens[this.pos];

      if (token.text.startsWith("\n")) {
        break;
      }
      nameParts.push(token.text);
      this.pos++;
    }

    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = nameParts.join("").trim();
    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName));

    linksMap[`${objectName.split(" ").join("-").toLowerCase()}`] = {
      target: `${objectName.split(" ").join("-").toLowerCase()}`,
      desc: `${objectName}`,
      scope: null,
      type: null,
      lb: null,
      rb: null,
      args: null,
    };

    section2Node.addChild(fullObjectNameNode);

    const descriptionNode = this.parseDescription();
    section2Node.addChild(descriptionNode);

    return section2Node;
  }

  /**
   * Метод для парсинга методов
   */
  private parseMethod(): { fullObjectNameNode: Node; group: string | null } {
    let group = null;
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);

    const typeToken = this.match(tokenTypesList.word);
    if (typeToken) {
      fullObjectNameNode.addChild(new Node(nodeNames.type, typeToken.text));
    }

    const scopeName = this.match(tokenTypesList.word);
    this.match(tokenTypesList.scopeResolution);

    const objectName = this.match(tokenTypesList.word);

    const propertyGroupAndName =
      scopeName && objectName ? objectName.text.split(".") : objectName ? objectName.text.split(".") : "";
    if (propertyGroupAndName.length > 1) {
      group = propertyGroupAndName[0];
    }

    if (scopeName && objectName) {
      fullObjectNameNode.addChild(new Node(nodeNames.scopeNameNode, scopeName.text));
      fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
      // добавляем ссылку на этот блок
      linksMap[`${scopeName.text}::${objectName.text}`] = {
        target: `${objectName.text}`,
        desc: `${objectName.text}`,
        scope: `${scopeName.text}`,
        type: linksTypes.method,
        lb: null,
        rb: null,
        args: null,
      };
    } else if (scopeName) {
      fullObjectNameNode.addChild(new Node(nodeNames.nameNode, scopeName.text));
      // добавляем ссылку на этот блок
      linksMap[`${scopeName.text}`] = {
        target: `${scopeName.text}`,
        desc: `${scopeName.text}`,
        scope: `${scopeName.text}`,
        type: linksTypes.method,
        lb: null,
        rb: null,
        args: null,
      };
    }

    const lb = this.require(tokenTypesList.lb);

    if (lb) {
      fullObjectNameNode.addChild(new Node(nodeNames.leftBracketNode, lb.text));
      // добавляем ссылку на этот блок
      if (scopeName && objectName) {
        linksMap[`${scopeName.text}::${objectName.text}`].lb = lb.text;
      } else if (scopeName) {
        linksMap[`${scopeName.text}`].lb = lb.text;
      }

      const args = this.parseMethodArgs();
      if (args === null) {
        console.error(`На позиции ${this.pos} неверное оформление аргументов [${this.filePath}]`);
      } else {
        const rb = this.require(tokenTypesList.rb);
        fullObjectNameNode.addChild(new Node(nodeNames.rightBracketNode, rb.text));

        // добавляем ссылку на этот блок
        if (scopeName && objectName) {
          linksMap[`${scopeName.text}::${objectName.text}`].rb = rb.text;
        } else if (scopeName) {
          linksMap[`${scopeName.text}`].rb = rb.text;
        }

        fullObjectNameNode.addChild(new Node(nodeNames.arguments, args));
      }
    }
    return { fullObjectNameNode, group };
  }

  /**
   * Метод для парсинга аргументов метода
   */
  private parseMethodArgs(): string | null {
    let args = "";
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (
        token.type === tokenTypesList.space ||
        token.type === tokenTypesList.word ||
        token.type === tokenTypesList.punctuationMarks
      ) {
        args += token.text;
      }
      if (token.type === tokenTypesList.rb) {
        return args;
      }
      this.pos++;
    }
    return null;
  }

  /**
   * Метод для парсинга qmlMethod
   */
  private parseQmlMethod(): { qmlMethodNode: Node; group: string | null } {
    this.require(tokenTypesList.qmlMethod);
    const qmlMethodNode = new Node(nodeNames.qmlMethod);

    const { fullObjectNameNode, group } = this.parseMethod();

    qmlMethodNode.addChild(fullObjectNameNode);

    return { qmlMethodNode, group };
  }

  /**
   * Метод для парсинга qmlAttachedMethod
   */
  private parseQmlAttachedMethod(): { qmlAttachedMethodNode: Node; group: string | null } {
    this.require(tokenTypesList.qmlAttachedMethod);
    const qmlAttachedMethodNode = new Node(nodeNames.qmlAttachedMethod);

    const { fullObjectNameNode, group } = this.parseMethod();

    qmlAttachedMethodNode.addChild(fullObjectNameNode);

    return { qmlAttachedMethodNode, group };
  }

  /**
   * Метод для парсинга QmlSignal
   */
  private parseQmlSignal(): { qmlSignalNode: Node; group: string | null } {
    let group = null;
    this.require(tokenTypesList.qmlSignal);
    const qmlSignalNode = new Node(nodeNames.qmlSignal);

    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const scopeName = this.require(tokenTypesList.word);

    this.require(tokenTypesList.scopeResolution);

    const objectName = this.require(tokenTypesList.word);

    const propertyGroupAndName = objectName.text.split(".");
    if (propertyGroupAndName.length > 1) {
      group = propertyGroupAndName[0];
    }

    fullObjectNameNode.addChild(new Node(nodeNames.scopeNameNode, scopeName.text));
    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));

    linksMap[`${scopeName.text}::${objectName.text}`] = {
      target: `${objectName.text}`,
      desc: `${objectName.text}`,
      scope: `${scopeName.text}`,
      type: linksTypes.method,
      lb: null,
      rb: null,
      args: null,
    };

    const lb = this.require(tokenTypesList.lb);
    // как обрабатывается параметр функции, может ли что-то быть в скобках
    if (lb) {
      fullObjectNameNode.addChild(new Node(nodeNames.leftBracketNode, lb.text));
      const rb = this.require(tokenTypesList.rb);
      fullObjectNameNode.addChild(new Node(nodeNames.rightBracketNode, rb.text));
      linksMap[`${scopeName.text}::${objectName.text}`].lb = lb.text;
      linksMap[`${scopeName.text}::${objectName.text}`].rb = rb.text;
    }

    qmlSignalNode.addChild(fullObjectNameNode);

    return { qmlSignalNode, group };
  }

  /**
   * Метод для парсинга qmlProperty
   */
  private parseQmlProperty(): { qmlPropertyNode: Node; group: string | null } {
    this.require(tokenTypesList.qmlProperty);
    const qmlPropertyNode = new Node(nodeNames.qmlProperty);

    const typeToken = this.match(tokenTypesList.word);
    if (typeToken) {
      qmlPropertyNode.addChild(new Node(nodeNames.type, typeToken.text));
    }
    const { fullObjectNameNode, group } = this.parseProperty();

    qmlPropertyNode.addChild(fullObjectNameNode);

    return { qmlPropertyNode, group };
  }

  /**
   * Метод для парсинга свойств
   */
  private parseProperty(): { fullObjectNameNode: Node; group: string | null } {
    let group = null;
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);

    const scopeName = this.require(tokenTypesList.word);
    this.require(tokenTypesList.scopeResolution);
    const objectName = this.require(tokenTypesList.word);

    const propertyGroupAndName = objectName.text.split(".");
    if (propertyGroupAndName.length > 1) {
      group = propertyGroupAndName[0];
    }

    fullObjectNameNode.addChild(new Node(nodeNames.scopeNameNode, scopeName.text));
    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    if (group) {
      fullObjectNameNode.addChild(new Node(nodeNames.groupNode, group));
    }
    // добавляем ссылку на этот блок
    linksMap[`${scopeName.text}::${objectName.text}`] = {
      target: `${objectName.text}`,
      desc: `${objectName.text}`,
      scope: `${scopeName.text}`,
      type: linksTypes.property,
      lb: null,
      rb: null,
      args: null,
    };

    return { fullObjectNameNode, group };
  }

  /**
   * Метод для парсинга QmlAttachedProperty
   */
  private parseQmlAttachedProperty(): { qmlAttachedPropertyNode: Node; group: string | null } {
    this.require(tokenTypesList.qmlAttachedProperty);
    const qmlAttachedPropertyNode = new Node(nodeNames.qmlAttachedProperty);

    const typeToken = this.match(tokenTypesList.word);
    if (typeToken) {
      qmlAttachedPropertyNode.addChild(new Node(nodeNames.type, typeToken.text));
    }
    const { fullObjectNameNode, group } = this.parseProperty();

    qmlAttachedPropertyNode.addChild(fullObjectNameNode);

    return { qmlAttachedPropertyNode, group };
  }

  /**
   * Метод для парсинга seeAlso
   */
  private parseSeeAlso(): Node {
    this.require(tokenTypesList.sa);
    const seeAlsoNode = new Node(nodeNames.seeAlso);

    while (this.pos < this.tokens.length) {
      const referenceNode = this.parseReference();
      seeAlsoNode.addChild(referenceNode);

      const commaToken = this.match(tokenTypesList.punctuationMarks);
      if (!commaToken || commaToken.text !== ",") {
        break;
      }
    }

    return seeAlsoNode;
  }

  /**
   * Метод для парсинга note
   */
  private parseNote(): Node {
    this.require(tokenTypesList.note);
    const noteNode = this.parseText(new Node(nodeNames.note));
    return noteNode;
  }

  /**
   * Метод для парсинга reference
   */
  private parseReference(): Node {
    const referenceNode = new Node(nodeNames.reference);

    const scopeName = this.match(tokenTypesList.word);
    const fullPropertyNameNode = new Node(nodeNames.fullObjectName);

    if (scopeName) {
      fullPropertyNameNode.addChild(new Node(nodeNames.scopeNameNode, scopeName.text));

      if (this.match(tokenTypesList.scopeResolution)) {
        const propertyName = this.require(tokenTypesList.word);
        const propertyNameNode = new Node(nodeNames.nameNode, propertyName.text);

        const lb = this.match(tokenTypesList.lb);
        if (lb) {
          propertyNameNode.addChild(new Node(nodeNames.leftBracketNode, lb.text));

          let args = "";
          while (this.pos < this.tokens.length) {
            const token = this.tokens[this.pos];
            if (token.type === tokenTypesList.space || token.type === tokenTypesList.word) {
              args += token.text;
            }
            if (token.type === tokenTypesList.rb) {
              const rb = this.require(tokenTypesList.rb);
              propertyNameNode.addChild(new Node(nodeNames.rightBracketNode, rb.text));

              break;
            }
            this.pos++;
          }
          propertyNameNode.addChild(new Node(nodeNames.arguments, args));
        }

        fullPropertyNameNode.addChild(propertyNameNode);
      }
    }

    referenceNode.addChild(fullPropertyNameNode);
    return referenceNode;
  }

  /**
   * Метод для парсинга текста
   */
  private parseText(node: Node, exitCondition?: (token: Token) => boolean): Node {
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (exitCondition && exitCondition(token)) {
        break;
      } else if (token.type.name === tokenNames.l) {
        const l = this.parseL();
        node.addChild(l);
      } else if (token.type.name === tokenNames.qml) {
        const qmlCode = this.parseCode(tokenNames.endQml);
        node.addChild(qmlCode);
      } else if (token.type.name === tokenNames.code) {
        const cppCode = this.parseCode(tokenNames.endCode);
        node.addChild(cppCode);
      } else if (token.type.name === tokenNames.c) {
        const c = this.parseC();
        node.addChild(c);
      } else if (token.type.name === tokenNames.a) {
        const a = this.parseA();
        node.addChild(a);
      } else if (token.type.name === tokenNames.image) {
        const image = this.parseImage();
        node.addChild(image);
      } else if (token.type.name === tokenNames.b) {
        const b = this.parseB();
        node.addChild(b);
      } else if (token.type.name === tokenNames.e) {
        const e = this.parseE();
        node.addChild(e);
      } else if (token.type.name === tokenNames.list) {
        const list = this.parseList();
        node.addChild(list);
      } else if (this.isTokenAllowed(token)) {
        this.pos++;
        node.addChild(new Node(token.type.name, token.text));
      } else if (token.text.startsWith("\\") || token.type.name === tokenNames.blockEnd) {
        break;
      } else {
        node.addChild(new Node(token.type.name, token.text));
        this.pos++;
      }
    }

    return node;
  }

  /**
   * Метод для парсинга \page
   */
  private parsePage(): Node {
    this.require(tokenTypesList.page);
    const pageNode = new Node(nodeNames.page);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    pageNode.addChild(fullObjectNameNode);

    return pageNode;
  }

  /**
   * Метод для парсинга \qmlmodule
   */
  private parseQmlModule(): Node {
    this.require(tokenTypesList.qmlModule);
    const qmlModuleNode = new Node(nodeNames.qmlModule);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);
    const objectVersion = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    fullObjectNameNode.addChild(new Node(nodeNames.version, objectVersion.text));

    qmlModuleNode.addChild(fullObjectNameNode);

    return qmlModuleNode;
  }

  private parsephrase(): string {
    let phrase = "";
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (
        token.text.startsWith("\\") ||
        token.type.name === tokenNames.blockEnd ||
        this.conditionTextStartsWithN(token)
      ) {
        break;
      } else {
        phrase += token.text;
        this.pos++;
      }
    }
    return phrase.trim();
  }

  /**
   * Метод для парсинга \startPage
   */
  private parseStartPage(): Node {
    this.require(tokenTypesList.startPage);
    const startPageNode = new Node(nodeNames.startPage);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.parsephrase();

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName));
    startPageNode.addChild(fullObjectNameNode);

    return startPageNode;
  }

  /**
   * Метод для парсинга \title
   */
  private parseTitle(): Node {
    this.require(tokenTypesList.title);
    const titleNode = new Node(nodeNames.title);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.parsephrase();

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName));
    titleNode.addChild(fullObjectNameNode);

    return titleNode;
  }

  /**
   * Метод для парсинга \annotatedlist
   */
  private parseAnnotatedList(): Node {
    this.require(tokenTypesList.annotatedList);
    const annotatedListNode = new Node(nodeNames.annotatedList);
    const fullObjectNameNode = new Node(nodeNames.fullObjectName);
    const objectName = this.require(tokenTypesList.word);

    fullObjectNameNode.addChild(new Node(nodeNames.nameNode, objectName.text));
    annotatedListNode.addChild(fullObjectNameNode);

    return annotatedListNode;
  }

  /**
   * Метод для парсинга описания
   */
  private parseDescription(): Node {
    const descriptionNode = this.parseText(new Node(nodeNames.description));
    return descriptionNode;
  }

  /**
   * Метод для парсинга Image
   * Обрабатываемый синтаксис
   * \image {Bandit.png} {A Golden Retriever holding a bag of coffee in its mouth}
   * \image Bandit.png {A Golden Retriever holding a bag of coffee in its mouth}
   * \image Bandit.png Bandit
   * \image Bandit.png "A Golden Retriever holding a bag of coffee in its mouth"
   */
  private parseImage(): Node {
    const image = this.require(tokenTypesList.image);
    const imageNode = new Node(nodeNames.image, image.text);
    let targetValue = "";
    let descValue = "";
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];

      // {target}
      if (token.type.name === tokenNames.lcb) {
        if (targetValue === "") {
          while (this.pos < this.tokens.length) {
            const curToken = this.tokens[this.pos];
            if (curToken.type.name === tokenNames.rcb) {
              break;
            }
            targetValue += curToken.text;
            this.pos++;
          }
          const target = new Node(nodeNames.target, targetValue);
          imageNode.addChild(target);
        }
        // {desc}
        else {
          while (this.pos < this.tokens.length) {
            const curToken = this.tokens[this.pos];
            if (curToken.type.name === tokenNames.rcb) {
              break;
            }
            descValue += curToken.text;
            this.pos++;
          }
          const desc = new Node(nodeNames.desc, descValue);
          imageNode.addChild(desc);
        }
      } else if (token.type.name === tokenNames.word) {
        if (targetValue === "") {
          targetValue += token.text;
          this.pos++;
          const target = new Node(nodeNames.target, targetValue);
          imageNode.addChild(target);
        } else {
          break;
        }
      } else if (token.type.name === tokenNames.wordInQuotes) {
        descValue += token.text;
        this.pos++;
        const desc = new Node(nodeNames.desc, descValue);
        imageNode.addChild(desc);
      } else if (token.type.name !== tokenNames.space) {
        break;
      }
      this.pos++;
    }
    return imageNode;
  }

  /**
   * Метод для парсинга \a
   */
  private parseA(): Node {
    const aNode = new Node(nodeNames.a);
    this.require(tokenTypesList.a);
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.word) {
        const aNodeValue = new Node(nodeNames.target, token.text);
        aNode.addChild(aNodeValue);
        this.pos++;
        break;
      }
      this.pos++;
    }
    return aNode;
  }

  /**
   * Метод для парсинга Image
   */
  private parseB(): Node {
    const b = this.require(tokenTypesList.b);
    const bNode = new Node(nodeNames.b, b.text);
    let bValue = "";
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.lcb) {
        this.require(tokenTypesList.lcb);
        while (this.pos < this.tokens.length) {
          const curToken = this.tokens[this.pos];
          if (curToken.type.name === tokenNames.rcb) {
            break;
          }
          bValue += curToken.text;
          this.pos++;
        }
        break;
      }
      this.pos++;
    }
    const bNodeValue = new Node(nodeNames.target, bValue);
    bNode.addChild(bNodeValue);

    return bNode;
  }

  /**
   * Метод для парсинга \e (emphasis, italics)
   */
  private parseE(): Node {
    const e = this.require(tokenTypesList.e);
    const eNode = new Node(nodeNames.e, e.text);
    let eValue = "";
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.lcb) {
        this.require(tokenTypesList.lcb);
        while (this.pos < this.tokens.length) {
          const curToken = this.tokens[this.pos];
          if (curToken.type.name === tokenNames.rcb) {
            this.pos++;
            break;
          }
          eValue += curToken.text;
          this.pos++;
        }
        break;
      } else if (token.type.name === tokenNames.word) {
        eValue += token.text;
        this.pos++;
        break;
      } else {
        this.pos++;
      }
    }
    const eNodeValue = new Node(nodeNames.target, eValue);
    eNode.addChild(eNodeValue);

    return eNode;
  }

  /**
   * Мутод для парсинга \c
   */
  private parseC(): Node {
    const c = this.require(tokenTypesList.c);
    const cNode = new Node(nodeNames.c, c.text);
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.word) {
        const cNodeValue = new Node(nodeNames.target, token.text);
        cNode.addChild(cNodeValue);
        this.pos++;
        break;
      }
      this.pos++;
    }
    return cNode;
  }

  /**
   * Метод для парсинга l
   */
  private parseL(): Node {
    const l = this.require(tokenTypesList.l);
    const lNode = new Node(nodeNames.l, l.text);
    let modeValue = "";
    let targetValue = "";
    let descValue = "";
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      // mode
      if (token.type.name === tokenNames.lsb) {
        this.require(tokenTypesList.lsb);
        while (this.pos < this.tokens.length) {
          const curToken = this.tokens[this.pos];
          if (curToken.type.name === tokenNames.rsb) {
            break;
          }
          modeValue += curToken.text;
          this.pos++;
        }
        const mode = new Node(nodeNames.mode, modeValue);
        lNode.addChild(mode);
      } else if (token.type.name === tokenNames.lcb) {
        this.require(tokenTypesList.lcb);
        /**
         * target | desc
         * Случай {target} | {target} {desc}
         *  */
        // target
        if (targetValue === "") {
          while (this.pos < this.tokens.length) {
            const curToken = this.tokens[this.pos];
            if (curToken.type.name === tokenNames.rcb) {
              break;
            }
            targetValue += curToken.text;
            this.pos++;
          }
          const target = new Node(nodeNames.target, targetValue);
          lNode.addChild(target);
        }
        // desc
        else {
          while (this.pos < this.tokens.length) {
            const curToken = this.tokens[this.pos];
            if (curToken.type.name === tokenNames.rcb) {
              break;
            }
            descValue += curToken.text;
            this.pos++;
          }
          const desc = new Node(nodeNames.desc, descValue);
          lNode.addChild(desc);
        }
        /**
         * Случай target (одно слово без {})
         */
      } else if (token.type.name === tokenNames.word) {
        if (targetValue === "") {
          targetValue += token.text;
          this.pos++;
          const target = new Node(nodeNames.target, targetValue);
          lNode.addChild(target);
        }
        break;
      } else if (token.type.name !== tokenNames.space) {
        break;
      }
      this.pos++;
    }

    return lNode;
  }
}
