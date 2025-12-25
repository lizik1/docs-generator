import path from "node:path";

import { Node, nodeNames } from "../AST/node";
import { Object, ObjectType } from "../types";
import { dedent } from "../lib";
import { extractMethods } from "./extract-methods";
import { extractProperties } from "./extract-properties";
import { extractQmlType } from "./extract-qmltype";
import { extractSignals } from "./extract-signals";
import { linksMap } from "../parser";
import { tokenNames } from "../token-type";

/**
 * виды контента
 */
const propsKeys = {
  qmlProperties: "qmlProperties",
  qmlSignals: "qmlSignals",
  qmlMethods: "qmlMethods",
  qmlTypes: "qmlTypes",
};

/**
 * типы кода
 */
const codeTypes = {
  qml: "qml",
  cpp: "cpp",
};

/**
 * Класс для записи данных в markdown
 *
 * @param tree - дерево токенов
 * @param libName - название библиотеки
 */
export default class MarkdownTemplate {
  constructor(
    private tree: Node,
    private libName: string,
    private fullPath: string,
  ) {}

  /**
   * Метод создания markdown файла
   */
  public createMarkdown() {
    const props: { [key: string]: any } = {};
    const propertiesLst = extractProperties(this.tree);
    const signalsLst = extractSignals(this.tree);
    const methodsLst = extractMethods(this.tree);
    const qmlTypesLst = extractQmlType(this.tree);

    propertiesLst ? (props[propsKeys.qmlProperties] = propertiesLst) : {};
    signalsLst ? (props[propsKeys.qmlSignals] = signalsLst) : {};
    methodsLst ? (props[propsKeys.qmlMethods] = methodsLst) : {};
    qmlTypesLst ? (props[propsKeys.qmlTypes] = qmlTypesLst) : {};

    return this.insertIntoTemplate(props);
  }

  /**
   * Метод для вставки в темплейт
   *
   * @param props - контент
   */
  private insertIntoTemplate(props: { [key: string]: any }): string {
    return [
      props.qmlTypes ? this.renderQmlType(props.qmlTypes).trim() : null,

      props.qmlProperties && this.renderQmlPropertyContents(props.qmlProperties).trim()
        ? this.renderQmlPropertyContents(props.qmlProperties).trim()
        : null,
      props.qmlSignals && this.renderSignalsContents(props.qmlSignals).trim()
        ? this.renderSignalsContents(props.qmlSignals).trim()
        : null,
      props.qmlMethods && this.renderMethodsContents(props.qmlMethods).trim()
        ? this.renderMethodsContents(props.qmlMethods).trim()
        : null,

      props.qmlTypes ? this.renderQmlTypes(props.qmlTypes).trim() : null,

      props.qmlProperties && this.renderQmlPropertyDescription(props.qmlProperties)
        ? this.renderQmlPropertyDescription(props.qmlProperties).trim()
        : null,
      props.qmlSignals && this.renderSignalsDescription(props.qmlSignals)
        ? this.renderSignalsDescription(props.qmlSignals).trim()
        : null,
      props.qmlMethods && this.renderMethodsDescription(props.qmlMethods)
        ? this.renderMethodsDescription(props.qmlMethods).trim()
        : null,
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  /**
   * Метод отрисовки qmlType
   *
   * @param QmlTypeLst - список объектов qmlType
   */
  private renderQmlType(qmlTypesLst: ObjectType[]): String {
    let qmlTypeDesc = ``;
    qmlTypesLst.map((qmlType) => {
      qmlType.objects.map((object: Object) => {
        qmlTypeDesc += `# QML-тип ${object.name}`.trim() + "\n";
      });
      qmlTypeDesc += qmlType.brief
        ? this.renderText(qmlType.brief) + " " + `${this.renderLinks("details", "Подробнее...", null, null)}`
        : "";
    });
    return qmlTypeDesc;
  }

  /**
   * Метод для отрисовки qmlTypes
   *
   * @param qmlTypesLst - список qmlTypes
   */
  private renderQmlTypes(qmlTypesLst: ObjectType[]): String {
    let qmlTypeDesc = `## Подробное описание { #details }`.trim() + "\n";
    qmlTypesLst.map((qmlType) => {
      qmlTypeDesc += qmlType.description ? this.renderText(qmlType.description) : "";
      qmlType.sections2?.children.map((section2) => {
        qmlTypeDesc += this.renderSection2(section2);
      });
    });
    return qmlTypeDesc;
  }

  /**
   * Метод для отрисовки section2
   *
   * @param section - нода section2
   */
  private renderSection2(section: Node): String {
    const name =
      section.children
        ?.find((c) => c.type === nodeNames.fullObjectName)
        ?.children?.find((c) => c.type === nodeNames.nameNode)?.value ?? null;
    const desc = section.children?.find((c) => c.type === nodeNames.description) ?? null;
    return (
      `## ${name} { ${name && this.renderAnchor(name.split(" ").join("-").toLowerCase())} }` +
      `${desc && this.renderText(desc)}`
    );
  }

  /**
   * Метод для отрисовки оглавления сигналов
   *
   * @param signalsLst - список сигналов
   */
  private renderSignalsContents(signalsLst: ObjectType[]): String {
    let signalsContents = `## Сигналы { #signals } `.trim() + "\n";
    signalsContents += signalsLst
      .map((signal) => {
        if (signal.group) {
          const groupLink = linksMap[`${signal.group}`];
          return (
            `* ${this.renderLinks(groupLink.target, groupLink.desc, null, groupLink.type ?? "")}` +
            `\n` +
            `${signal.objects
              .map((object: Object) => {
                const link = linksMap[`${object.scope}::${object.name}`];
                return `\t* ${this.renderLinks(link.target, link.desc, null, link.type ?? "", link.lb ?? "", link.rb ?? "")} : ${object.type}`;
              })
              .join("\n")} `
          );
        } else {
          const link = linksMap[`${signal.objects[0].scope}::${signal.objects[0].name}`];
          return `* ${this.renderLinks(link.target, link.desc, null, link.type ?? "", link.lb ?? "", link.rb ?? "")}`;
        }
      })
      .join("\n");

    return signalsContents;
  }

  /**
   * Метод для отрисовки описания сигналов
   *
   * @param signalsLst - список сигналов
   */
  private renderSignalsDescription(signalsLst: ObjectType[]): String {
    let signalsDescription = `## Описание сигналов { ${this.renderAnchor("описание-сигналов")} } \n`;
    signalsDescription += signalsLst
      .map((signal) => {
        const objName = signal.objects[0].name;
        const lb = signal.objects[0].lb || "";
        const rb = signal.objects[0].rb || "";
        const link = linksMap[`${signal.objects[0].scope}::${signal.objects[0].name}`];
        return (
          `\`\`\`qml { ${this.renderAnchor(link.target, link.type ?? "")} }\n` +
          `${objName}${lb}${rb}\n` +
          `\`\`\`` +
          "\n" +
          `${signal.description ? this.renderText(signal.description) : ""}` +
          `${signal.note ? "**Примечание.** " + this.renderText(signal.note) : ""}` +
          `${signal.sa ? "**См.также** " + this.renderSeeAlso(signal.sa) : ""}`
        );
      })
      .join("\n");
    return signalsDescription;
  }

  /**
   * Метод для отрисовки оглавления методов
   *
   * @param methodsLst - список методов
   */
  private renderMethodsContents(methodsLst: ObjectType[]): String {
    let methodContents = `## Методы { #methods } `.trim() + "\n";
    methodContents += methodsLst
      .map((method) => {
        if (method.group) {
          const groupLink = linksMap[`${method.group}`];
          return (
            `* ${this.renderLinks(groupLink.target, groupLink.desc, null, groupLink.type ?? "")}` +
            `\n` +
            `${method.objects
              .map((object: Object) => {
                const link = linksMap[`${object.scope}::${object.name}`];
                return `\t* ${this.renderLinks(link.target, link.desc, null, link.type ?? "", link.lb ?? "", link.rb ?? "")} : ${object.type}`;
              })
              .join("\n")} `
          );
        } else {
          const link = linksMap[`${method.objects[0].scope}::${method.objects[0].name}`];
          return `* ${this.renderLinks(link.target, link.desc, null, link.type ?? "", link.lb ?? "", link.rb ?? "")}`;
        }
      })
      .join("\n");
    return methodContents;
  }

  /**
   * Метод для отрисовки описания методов
   *
   * @param methodsLst - список методов
   */
  private renderMethodsDescription(methodsLst: ObjectType[]): String {
    let methodsDescription = `## Описание методов {${this.renderAnchor("описание-методов")}} \n`;
    methodsDescription += methodsLst
      .map((method) => {
        const objName = method.objects[0].name;
        const lb = method.objects[0].lb || "";
        const rb = method.objects[0].rb || "";
        const link = linksMap[`${method.objects[0].scope}::${method.objects[0].name}`];
        return (
          `\`\`\`qml { ${this.renderAnchor(link.target, link.type ?? "")} }\n` +
          `${objName}${lb}${rb}\n` +
          `\`\`\`\n` +
          `${method.description ? this.renderText(method.description) : ""}` +
          `${method.note ? "**Примечание.** " + this.renderText(method.note) : ""}` +
          `${method.sa ? "**См.также** " + this.renderSeeAlso(method.sa) : ""}`
        );
      })
      .join("\n");
    return methodsDescription;
  }

  /**
   * Метод для отрисовки оглавления свойств
   *
   * @param propertiesLst -список свойств
   */
  private renderQmlPropertyContents(propertiesLst: ObjectType[]): String {
    let propertiesAnnotation = `## Свойства { ${this.renderAnchor("properties")} } `.trim() + "\n";
    propertiesAnnotation += propertiesLst
      .map((property) => {
        if (property.group) {
          const groupLink = linksMap[`${property.group}`];
          return (
            `* ${this.renderLinks(groupLink.target, groupLink.desc, null, groupLink.type ?? "")}` +
            `\n` +
            `${property.objects
              .map((object: Object) => {
                const link = linksMap[`${object.scope}::${object.name}`];
                return `\t* ${this.renderLinks(link.target, link.desc, null, link.type ?? "")} : ${object.type}`;
              })
              .join("\n")} `
          );
        } else {
          const link = linksMap[`${property.objects[0].scope}::${property.objects[0].name}`];
          return `* ${this.renderLinks(link.target, link.desc, null, link.type ?? "")} : ${property.objects[0].type} `;
        }
      })
      .join("\n");
    return propertiesAnnotation;
  }

  /**
   * Метод для отрисовки описания свойств
   *
   * @param propertiesList - список свойств
   */
  private renderQmlPropertyDescription(propertiesList: ObjectType[]): String {
    let propertiesDescription = `## Описание свойств {${this.renderAnchor("описание-свойств")}} \n`;
    propertiesDescription += propertiesList
      .map((prop) => {
        const objName = prop.objects[0].name;
        const objType = prop.objects[0].type;
        const link = linksMap[`${prop.objects[0].scope}::${prop.objects[0].name}`];
        return (
          `\`\`\`qml { ${this.renderAnchor(link.target, link.type ?? "")} }\n` +
          `${objName} : ${objType}\n` +
          `\`\`\``.trim() +
          "\n" +
          `${prop.description ? this.renderText(prop.description) : ""}` +
          `${prop.note ? "**Примечание.** " + this.renderText(prop.note) : ""}` +
          `${prop.sa ? "**См.также** " + this.renderSeeAlso(prop.sa) : ""}`
        );
      })
      .join("\n");
    return propertiesDescription;
  }

  /**
   * Метод для отрисовки seeAlso
   *
   * @param saNode - узел sa
   */
  private renderSeeAlso(saNode: Node) {
    const linksArray: string[] = [];
    saNode.children.forEach((ref) => {
      const name =
        ref.children
          ?.find((c) => c.type === nodeNames.fullObjectName)
          ?.children?.find((c) => c.type === nodeNames.nameNode)?.value ?? null;
      const scope =
        ref.children
          ?.find((c) => c.type === nodeNames.fullObjectName)
          ?.children?.find((c) => c.type === nodeNames.scopeNameNode)?.value ?? null;
      const link = linksMap[`${scope}::${name}`];
      if (link) {
        linksArray.push(this.renderLinks(link.target, link.desc, link.scope ?? null, link.type ?? ""));
      }
    });
    return linksArray.join(", ");
  }

  /**
   * Метод для отрисовки ссылок
   *
   * @param target - название ссылки (внутри ссылки)
   * @param desc - заголовок ссылки (видимая часть)
   * @param scope - область видимости
   * @param type - тип ссылки
   * @param params - остальные параметры
   */
  private renderLinks(
    target: string,
    desc: string,
    scope: string | null,
    type: string | null,
    ...params: string[]
  ): string {
    return `[${scope ? scope + "::" : ""}${desc}${params.join("")}](#${target}${type ? "-" + type : ""})`;
  }

  /**
   * Метод для отрисовки якорей
   *
   * @param linkName - заголовок ссылки (видимая часть)
   * @param type - тип ссылки
   */
  private renderAnchor(linkName: string, type?: string): string {
    return type ? `#${linkName}-${type}` : `#${linkName}`;
  }

  /**
   * Метод для отрисовки картинок
   *
   * @param imgName - название картинки
   * @param imgDesc - описания картинки
   * @param addPath - добавочный путь
   */
  private renderImage(imageNode: Node, addPath = "/files"): string {
    const targetValue = imageNode.children?.find((c) => c.type === nodeNames.target)?.value ?? null;
    const descValue = imageNode.children?.find((c) => c.type === nodeNames.desc)?.value ?? targetValue;
    return `![${descValue}](${path.join(addPath, this.libName.split("-").join("_") + "_" + targetValue)})`;
  }

  // необходимо сделать обработки для различных типов кода, сейчас qml
  /**
   * Метод для отрисовки блоков кода
   *
   * @param text - текст для обработки
   * @param pos - позиция рендеринга
   * @param textLength - длина текста
   * @param codeType - тип кода
   */
  private renderCode(
    text: Node,
    curPos: number,
    textLength: number,
    codeType: string,
  ): { codeStr: string; pos: number } {
    let pos = curPos;
    let codeStr = `\`\`\`${codeType}\n`;
    while (pos < textLength) {
      const currentWord = text.children[pos];

      if (currentWord.type === tokenNames.endQml) {
        pos++;
        break;
      }

      codeStr += currentWord.value;
      pos++;
    }
    codeStr += `\n\`\`\`\n`;
    return { codeStr, pos };
  }

  /**
   * Метод для пропуска пробелов
   *
   * @param text - текст
   * @param pos - позиция
   * @param textLength - длина текста
   */
  private skipSpace(text: Node, curPos: number, textLength: number): number {
    let pos = curPos;
    let currentWord = text.children[pos];
    // пропускам пробелы
    while (pos < textLength && currentWord.type === tokenNames.space) {
      pos++;
      currentWord = text.children[pos];
    }
    return pos;
  }

  /**
   * Базовый синтаксис \l [criteria] {target} {link text}
   * Рассматриваемые варианты:
   * \l target
   * \l {target}
   * \l {target} {link text}
   *
   * Метод для отрисовки l
   *
   * @param lNode - объекта класса lNode
   */
  private renderL(lNode: Node): string {
    const modeValue = lNode.children?.find((c) => c.type === nodeNames.mode)?.value ?? null;
    const targetValue = lNode.children?.find((c) => c.type === nodeNames.target)?.value ?? null;
    const descValue = lNode.children?.find((c) => c.type === nodeNames.mode)?.value ?? null;
    let lStr = "";

    if (targetValue) {
      const link = linksMap[`${targetValue.split(" ").join("-").toLowerCase()}`] ?? {
        target: targetValue.trim().split(" ").join("-").toLowerCase(),
        desc: descValue,
        mode: modeValue,
      };
      const { target, desc } = link;
      lStr = this.renderLinks(target, desc !== "" && desc !== null ? desc : targetValue, null, null);
      // console.log(lStr, lNode);

      return lStr;
    }
    return "";
  }

  /**
   * Метод для отрисовки с
   *
   * @param cNode - объекта класса cNode
   */
  private renderC(cNode: Node): string {
    const targetValue = cNode.children?.find((c) => c.type === nodeNames.target)?.value ?? null;
    return "`" + targetValue + "`";
  }

  /**
   * Метод для отрисовки с
   *
   * @param cNode - объекта класса cNode
   */
  private renderB(bNode: Node): string {
    const targetValue = bNode.children?.find((c) => c.type === nodeNames.target)?.value ?? null;
    return `**${targetValue}**`;
  }

  /**
   * Метод для отрисовки текста
   *
   * @param text - текст
   */
  private renderText(text: Node): string {
    let procText = "";
    let pos = 0;
    const textLength = text.children.length ?? 0;
    while (pos < textLength) {
      const token = text.children[pos];
      if (token.type === nodeNames.c) {
        procText += this.renderC(token);
        pos++;
      } else if (token.type === nodeNames.image) {
        procText += this.renderImage(token);
        pos++;
      } else if (token.type === nodeNames.b) {
        procText += this.renderB(token);
        pos++;
      }
      // TODO
      // else if (token.type === tokenNames.scopeResolution) {
      //   // нужно ли делать ссылку объект, если он находится уже в области, на которую ссылаемся. Пример, ссылки в iconContainer.
      //   const scope = text.children[pos - 1].value;
      //   const scopeResolution = token.value;
      //   pos++;

      //   const link = linksMap[`${scope}${scopeResolution}${token.value}`] ?? null;
      // if (link) {
      //   const { target, desc, scope: linkScope, type } = link;
      //   procText = procText.split(" ").slice(0, -1).join(" ") + " ";
      //   procText += this.renderLinks(target, desc, linkScope ?? null, type ?? "");
      // }
      // }
      else if (token.type === nodeNames.qmlCode) {
        const codeType = codeTypes.qml;
        pos++;

        const { codeStr: code, pos: curPos } = this.renderCode(text, pos, textLength, codeType);
        procText += code;
        pos = curPos;
      } else if (token.type === nodeNames.cppCode) {
        const codeType = codeTypes.cpp;
        pos++;

        const { codeStr: code, pos: curPos } = this.renderCode(text, pos, textLength, codeType);
        procText += code;
        pos = curPos;
      } else if (token.type === nodeNames.l) {
        procText += this.renderL(token);
        pos++;
      } else {
        procText += token.value;
      }
      pos++;
    }
    return dedent(procText);
  }
}
