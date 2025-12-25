/**
 * класс типа токена
 *
 * @param name - наименование типа
 * @param regex - регулярное выражение для типа
 */
export default class TokenType {
  constructor(
    public name: string,
    public regex: RegExp,
  ) {}
}

/**
 * Список всех типов токенов и регулярных выражений для них
 * Сортировка должна быть по алфавиту, внутри по алфавиту, если слово заканчивается на ту же букву, что и слово рядом, то выше в списке более длинное слово.
 * Например, сначала будет list, потом - li. Это нужно, чтобы токены определялись правильно.
 */
export const tokenTypesList = {
  //a
  annotatedList: new TokenType("annotatedList", new RegExp(`^\\\\annotatedlist`)),
  a: new TokenType("a", new RegExp(`^\\\\a`)),

  //b
  blockStart: new TokenType("blockStart", new RegExp(`^\\/\\*!`)),
  blockEnd: new TokenType("blockEnd", new RegExp(`^\\*\\/`)),
  brief: new TokenType("brief", new RegExp(`^\\\\brief`)),
  b: new TokenType("b", new RegExp(`^\\\\b`)),

  //c
  code: new TokenType("code", new RegExp(`^\\\\code`)),
  c: new TokenType("c", new RegExp(`^\\\\c`)),

  //d
  default: new TokenType("default", new RegExp(`^\\\\default`)),

  //e
  endCode: new TokenType("endCode", new RegExp(`^\\\\endcode`)),
  endlist: new TokenType("endList", new RegExp(`^\\\\endlist`)),
  endQml: new TokenType("endQml", new RegExp(`^\\\\endqml`)),
  e: new TokenType("e", new RegExp(`^\\\\e`)),

  //f

  //g

  //h

  //i
  inGroup: new TokenType("inGroup", new RegExp(`^\\\\ingroup`)),
  inherits: new TokenType("inherits", new RegExp(`^\\\\inherits`)),
  image: new TokenType("image", new RegExp(`^\\\\image`)),
  inQmlModule: new TokenType("inQmlModule", new RegExp(`^\\\\inqmlmodule`)),

  //j

  //k

  //l
  list: new TokenType("list", new RegExp(`^\\\\list`)),
  li: new TokenType("li", new RegExp(`^\\\\li`)),
  l: new TokenType("l", new RegExp(`^\\\\l`)),

  //m

  //n
  note: new TokenType("note", new RegExp(`^\\\\note`)),

  //0

  //p
  page: new TokenType("page", new RegExp(`^\\\\page`)),

  //q
  qmlAttachedMethod: new TokenType("qmlAttachedMethod", new RegExp(`^\\\\qmlattachedmethod`)),
  qmlAttachedProperty: new TokenType("qmlAttachedProperty", new RegExp(`^\\\\qmlattachedproperty`)),
  qmlMethod: new TokenType("qmlMethod", new RegExp(`^\\\\qmlmethod`)),
  qmlModule: new TokenType("qmlModule", new RegExp(`^\\\\qmlmodule`)),
  qmlProperty: new TokenType("qmlProperty", new RegExp(`^\\\\qmlproperty`)),
  qmlSignal: new TokenType("qmlSignal", new RegExp(`^\\\\qmlsignal`)),
  qmlType: new TokenType("qmlType", new RegExp(`^\\\\qmltype`)),
  qml: new TokenType("qml", new RegExp(`^\\\\qml`)),

  //r
  readonly: new TokenType("readonly", new RegExp(`^\\\\readonly`)),

  //s
  sa: new TokenType("sa", new RegExp(`^\\\\sa`)),
  section2: new TokenType("section2", new RegExp(`^\\\\section2`)),
  section1: new TokenType("section1", new RegExp(`^\\\\section1`)),
  startPage: new TokenType("startPage", new RegExp(`^\\\\startpage`)),

  //t
  title: new TokenType("title", new RegExp(`^\\\\title`)),

  //u

  //v
  value: new TokenType("value", new RegExp(`^\\\\value`)),

  //w
  wordInQuotes: new TokenType("wordInQuotes", new RegExp(`^"([^"]+)"`)),
  word: new TokenType(
    "word",
    new RegExp(`^[a-zA-Z0-9<>_\\-а-яА-ЯёЁ']+(?:[._-][a-zA-Z0-9<>_\\-а-яА-ЯёЁ']+)*`),
  ),

  //x

  //y

  //z

  // special symbols
  scopeResolution: new TokenType("scopeResolution", new RegExp(`^::`)),
  slash: new TokenType("slash", new RegExp(`^\\/`)),
  space: new TokenType("space", new RegExp(`^\\s+`)),
  rb: new TokenType("rb", new RegExp(`^\\)`)),
  rcb: new TokenType("rcb", new RegExp(`^\\}`)),
  punctuationMarks: new TokenType("punctuationMarks", new RegExp(`^[\*!?+;:.,\!]`)),
  lb: new TokenType("lb", new RegExp(`^\\(`)),
  lcb: new TokenType("lcb", new RegExp(`^\\{`)),
  lsb: new TokenType("lsb", new RegExp(`^\\[`)),
  rsb: new TokenType("rsb", new RegExp(`^\\]`)),
};

/**
 * список имен токенов. Порядок не важен.
 */
export const tokenNames = {
  blockStart: "blockStart",
  blockEnd: "blockEnd",
  space: "space",
  qmlProperty: "qmlProperty",
  qmlAttachedProperty: "qmlAttachedProperty",
  sa: "sa",
  note: "note",
  c: "c",
  a: "a",
  b: "b",
  word: "word",
  scopeResolution: "scopeResolution",
  punctuationMarks: "punctuationMarks",
  qmlType: "qmlType",
  inherits: "inherits",
  inQmlModule: "inQmlModule",
  inGroup: "inGroup",
  brief: "brief",
  image: "image",
  section1: "section1",
  section2: "section2",
  qml: "qml",
  endQml: "endQml",
  default: "default",
  readonly: "readonly",
  qmlSignal: "qmlSignal",
  qmlMethod: "qmlMethod",
  qmlAttachedMethod: "qmlAttachedMethod",
  qmlModule: "qmlModule",
  list: "list",
  li: "li",
  l: "l",
  lcb: "lcb",
  rcb: "rcb",
  lb: "lb",
  rb: "rb",
  wordInQuotes: "wordInQuotes",
  slash: "slash",
  endCode: "endCode",
  endlist: "endList",
  e: "e",
  startPage: "startPage",
  page: "page",
  title: "title",
  value: "value",
  lsb: "lsb",
  rsb: "rsb",
  annotatedList: "annotatedList",
  code: "code",
};
