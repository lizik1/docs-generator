
/**
 * класс типа токена
 *
 * @param name - наименование типа
 * @param regex - регулярное выражение для типа
 */
export default class TokenType {
    constructor(public name: string, public regex: RegExp) { }
}


/**
 * Список всех типов токенов и регулярных выражений для них
 */
export const tokenTypesList = {
    "blockStart": new TokenType("blockStart", new RegExp(`^\\/\\*!`)),
    "blockEnd": new TokenType("blockEnd", new RegExp(`^\\*\\/`)),
    "space": new TokenType("space", new RegExp(`^\\s+`)),
    "qmlProperty": new TokenType("qmlProperty", new RegExp(`^\\\\qmlproperty`)),
    "sa": new TokenType("sa", new RegExp(`^\\\\sa`)),
    "note": new TokenType("note", new RegExp(`^\\\\note`)),
    "c": new TokenType("c", new RegExp(`^\\\\c`)),
    "word": new TokenType("word", new RegExp(`^[a-zA-Z0-9<>_-]+(?:[._-][a-zA-Z0-9<>_-]+)*`)),
    "scopeResolution": new TokenType("scopeResolution", new RegExp(`^::`)),
    "punctuationMarks": new TokenType("punctuationMarks", new RegExp(`^[:.,\!]`)),
    "qmlType": new TokenType("qmlType", new RegExp(`^\\\\qmltype`)),
    "inherits": new TokenType("inherits", new RegExp(`^\\\\inherits`)),
    "inQmlModule": new TokenType("inQmlModule", new RegExp(`^\\\\inqmlmodule`)),
    "inGroup": new TokenType("inGroup", new RegExp(`^\\\\ingroup`)),
    "brief": new TokenType("brief", new RegExp(`^\\\\brief`)),
    "image": new TokenType("image", new RegExp(`^\\\\image`)),
    "section2": new TokenType("section2", new RegExp(`^\\\\section2`)),
    "endqml": new TokenType("endqml", new RegExp(`^\\\\endqml`)),
    "default": new TokenType("default", new RegExp(`^\\\\default`)),
    "readonly": new TokenType("readonly", new RegExp(`^\\\\readonly`)),
    "qmlSignal": new TokenType("qmlSignal", new RegExp(`^\\\\qmlsignal`)),
    "qmlMethod": new TokenType("qmlMethod", new RegExp(`^\\\\qmlmethod`)),
    "qml": new TokenType("qml", new RegExp(`^\\\\qml`)),
    "l": new TokenType("l", new RegExp(`^\\\\l`)),
    "lcb": new TokenType("lcb", new RegExp(`^\\{`)),
    "rcb": new TokenType("rcb", new RegExp(`^\\}`)),
    "lb": new TokenType("lb", new RegExp(`^\\(`)),
    "rb": new TokenType("rb", new RegExp(`^\\)`)),
    "wordInQuotes": new TokenType("wordInQuotes", new RegExp(`^"([^"]+)"`)),
    "slash": new TokenType("slash", new RegExp(`^\\/`)),
}


/**
 * список имен токенов
 */
export const tokenNames = {
    blockStart: "blockStart",
    blockEnd: "blockEnd",
    space: "space",
    qmlProperty: "qmlProperty",
    sa: "sa",
    note: "note",
    c: "c",
    word: "word",
    scopeResolution: "scopeResolution",
    punctuationMarks: "punctuationMarks",
    qmlType: "qmlType",
    inherits: "inherits",
    inQmlModule: "inQmlModule",
    inGroup: "inGroup",
    brief: "brief",
    image: "image",
    section2: "section2",
    qml: "qml",
    endqml: "endqml",
    default: "default",
    readonly: "readonly",
    qmlSignal: "qmlSignal",
    qmlMethod: "qmlMethod",
    l: "l",
    lcb: "lcb",
    rcb: "rcb",
    lb: "lb",
    rb: "rb",
    wordInQuotes: "wordInQuotes",
    slash: "slash"
};