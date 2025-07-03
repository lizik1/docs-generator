import path from "node:path";

import Lexer from "./lexer";
import { changeFileExtension, saveToFile } from "./lib";
import Parser from "./parser";
import MarkdownTemplate from "./templates/markdown-template";

const qmlPath = "./data/test.qdoc";
// название библиотеки, потом будет браться из названия папки
const libName = "aurora-controls";
const outputDir = "data";

// получаем токены
const lexer = new Lexer(qmlPath);
lexer.lexAnalysis();
const tokenList = JSON.stringify(lexer.getTokenList(), null, 2);
saveToFile(tokenList, "tokenList.json", "data/test-output");

// строим дерево
const parser = new Parser(lexer.getTokenList(), libName);
const tree = parser.parse();
const outputTree = JSON.stringify(tree, null, 2);
saveToFile(outputTree, "outputTree.json", path.join(outputDir, "test-output"));

// используем темплейт для записи
const markdown = new MarkdownTemplate(tree, libName);
const content = markdown.createMarkdown();
saveToFile(content, changeFileExtension(qmlPath, "md"), "data/test-output");
