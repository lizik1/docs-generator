/**
 типы узлов
 */
export const nodeNames = {
  block: "Block",
  qmlProperty: "QmlProperty",
  qmlAttachedProperty: "QmlAttachedProperty",
  qmlSignal: "QmlSignal",
  qmlMethod: "QmlMethod",
  qmlAttachedMethod: "QmlAttachedMethod",
  type: "Type",
  inherits: "Inherits",
  inqmlmodule: "Inqmlmodule",
  ingroup: "Ingroup",
  fullObjectName: "FullObjectName",
  scopeNameNode: "ScopeNameNode",
  nameNode: "NameNode",
  description: "Description",
  brief: "Brief",
  note: "Note",
  text: "Text",
  seeAlso: "SeeAlso",
  reference: "Reference",
  leftBracketNode: "LeftBracketNode",
  rightBracketNode: "RightBracketNode",
  groupNode: "groupNode",
  qmlType: "qmlType",
  sections2: "Sections2",
  section2: "Section2",
  sections1: "Sections1",
  section1: "Section1",
  arguments: "Arguments",
  list: "list",
  li: "li",
  l: "l",
  c: "c",
  a: "a",
  b: "b",
  e: "e",
  image: "Image",
  mode: "Mode",
  target: "Target",
  desc: "Desc",
  numbering: "Numbering",
  listChildren: "listChildren",
  page: "Page",
  annotatedList: "AnnotatedList",
  startPage: "StartPage",
  qmlModule: "QmlModule",
  version: "Version",
  title: "Title",
  cppCode: "CppCode",
  qmlCode: "QmlCode",
};

/**
 * Класс Node предназначен для создания узлов в дереве
 *
 * @param children - список с дочерними узлами
 * @param type - тип узла
 * @param value - значение ущла
 */
export class Node {
  children: Node[];

  constructor(
    public type: string,
    public value: string | null = null,
  ) {
    this.children = [];
  }

  /**
   * Метод для добавления дочерней ноды
   *
   * @param child - дочерняя нода
   */
  addChild(child: Node) {
    this.children.push(child);
  }
}
