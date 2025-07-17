import { Node, nodeNames } from "./AST/node";
import Token from "./token";
import TokenType, { tokenNames, tokenTypesList } from "./token-type";
import { LinksMapType } from "./types";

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
    return (
      token.type.name === tokenNames.image ||
      token.type.name === tokenNames.qml ||
      token.type.name === tokenNames.a ||
      token.type.name === tokenNames.b ||
      token.type.name === tokenNames.e ||
      token.type.name === tokenNames.list ||
      token.type.name === tokenNames.li ||
      token.type.name === tokenNames.endCode ||
      token.type.name === tokenNames.endlist ||
      token.type.name === tokenNames.endqml
    );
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
    // let sections1Node = new Node(nodeNames.sections1);
    let sections2Node = new Node(nodeNames.sections2);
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
      }

      if (token.type.name === tokenNames.qmlSignal) {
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
      }

      if (token.type.name === tokenNames.qmlMethod) {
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
        if (token.type.name === tokenNames.qmlAttachedMethod) {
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
        const inheritsfNode = this.parseInherits();
        blockNode.addChild(inheritsfNode);
      } else if (token.type.name === tokenNames.inQmlModule) {
        const inQmlModuleNode = this.parseInQmlModule();
        blockNode.addChild(inQmlModuleNode);
      } else if (token.type.name === tokenNames.inGroup) {
        const inGroupNode = this.parseInGroup();
        blockNode.addChild(inGroupNode);
      } else if (token.type.name === tokenNames.brief) {
        const briefNode = this.parseBrief();
        blockNode.addChild(briefNode);
      } else if (token.type.name === tokenNames.section2) {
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
   * Метод для парсинга brief
   */
  private parseBrief(): Node {
    this.require(tokenTypesList.brief);
    const briefNode = new Node(nodeNames.brief);
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (this.isTokenAllowed(token)) {
        this.pos++;
        briefNode.addChild(new Node(token.type.name, token.text));
        continue;
      } else if (
        token.text.startsWith("\\") ||
        token.type.name === tokenNames.blockEnd ||
        token.text.startsWith("\n")
      ) {
        break;
      }
      briefNode.addChild(new Node(token.type.name, token.text));
      this.pos++;
    }
    return briefNode;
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
      target: `${objectName}`,
      desc: `${objectName.split(" ").join("-").toLowerCase()}`,
      scope: null,
      type: null,
      lb: null,
      rb: null,
      args: null,
    };

    section2Node.addChild(fullObjectNameNode);

    if (!token.text.startsWith("\\") || this.isTokenAllowed(token)) {
      const descriptionNode = this.parseDescription();
      section2Node.addChild(descriptionNode);
    }
    return section2Node;
  }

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
    let group = null;

    this.require(tokenTypesList.qmlProperty);
    const qmlPropertyNode = new Node(nodeNames.qmlProperty);

    const typeToken = this.match(tokenTypesList.word);
    if (typeToken) {
      qmlPropertyNode.addChild(new Node(nodeNames.type, typeToken.text));
    }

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

    qmlPropertyNode.addChild(fullObjectNameNode);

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

    return { qmlPropertyNode, group };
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
  private parseText(node: Node): Node {
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.l) {
        const l = this.parseL();
        node.addChild(l);
      } else if (token.type.name === tokenNames.c) {
        const c = this.parseC();
        node.addChild(c);
      } else if (this.isTokenAllowed(token)) {
        this.pos++;
        node.addChild(new Node(token.type.name, token.text));
        continue;
      } else if (token.text.startsWith("\\") || token.type.name === tokenNames.blockEnd) {
        break;
      }
      node.addChild(new Node(token.type.name, token.text));
      this.pos++;
    }
    return node;
  }

  /**
   * Метод для парсинга описания
   */
  private parseDescription(): Node {
    const descriptionNode = this.parseText(new Node(nodeNames.description));
    return descriptionNode;
  }
  /**
   * Мутод для парсинга c
   */
  private parseC(): Node {
    const cNode = new Node(nodeNames.c);
    this.require(tokenTypesList.c);
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];
      if (token.type.name === tokenNames.word) {
        cNode.value = token.text;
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
    const lNode = new Node(nodeNames.l);
    this.require(tokenTypesList.l);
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
