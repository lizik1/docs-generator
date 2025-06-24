import Lexer from "./lexer"
import { changeFileExtension, downloadFile, readFile } from "./lib";
import * as fs from 'fs';
import Parser from "./parser";
import MarkdownTemplate from "./templates/markdown-template";
import path from "node:path";


const qmlPath = './data/test.qdoc';
// название библиотеки, потом будет браться из названия папки
const libName = 'aurora-controls';
const outputDir = 'data';


const code = readFile(qmlPath);

// получаем токены
const lexer = new Lexer(code);
lexer.lexAnalysis();
const tokenList =  JSON.stringify(lexer.tokenList, null, 2);
downloadFile(tokenList, 'tokenList.json', 'data/test-output')

// строим дерево
const parser = new Parser(lexer.tokenList, libName);
const tree = parser.parse();
const outputTree = JSON.stringify(tree, null, 2);
downloadFile(outputTree, 'outputTree.json', path.join(outputDir, 'test-output'));

// используем темплейт для записи
const markdown = new MarkdownTemplate(tree, libName);
const content = markdown.createMarkdown();
downloadFile(content, changeFileExtension(qmlPath, 'md'), 'data/test-output')

