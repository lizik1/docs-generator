import path from "node:path";

import * as fs from "fs";

import Lexer from "./lexer";
import { baseFileName, baseFileNameWithoutExt, changeFileExtension, saveToFile } from "./lib";
import Parser from "./parser";
import MarkdownTemplate from "./templates/markdown-template";

// папка со всеми тестовыми файлами
const directoryPath: string = `./data/test-doc`;
const outputDir: string = `./data/test-doc`;

// название библиотеки, потом будет браться из названия папки
const libName = "aurora-controls";

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    console.error(`No such dir`, err);
    return;
  }

  files.forEach((file) => {
    const fullPath: string = path.join(directoryPath, file);
    fs.stat(fullPath, (err, stats) => {
      if (err) {
        console.error(err);
        return;
      }

      if (stats.isFile()) {
        const resPath = path.join(outputDir, baseFileNameWithoutExt(fullPath));
        // для удобства создадим папку со всеми данными по файлу
        if (!fs.existsSync(resPath) && !fs.statSync(resPath).isDirectory()) {
          fs.mkdirSync(resPath);
        }

        // получаем токены
        const lexer = new Lexer(fullPath);
        lexer.lexAnalysis();
        const tokenList = JSON.stringify(lexer.getTokenList(), null, 2);
        saveToFile(
          tokenList,
          `tokenList_${baseFileNameWithoutExt(fullPath)}.json`,
          path.join(outputDir, baseFileNameWithoutExt(fullPath)),
        );

        // строим дерево
        const parser = new Parser(lexer.getTokenList(), libName, fullPath);
        const tree = parser.parse();
        const outputTree = JSON.stringify(tree, null, 2);
        saveToFile(
          outputTree,
          `outputTree_${baseFileName(fullPath)}.json`,
          path.join(outputDir, baseFileNameWithoutExt(fullPath)),
        );

        // используем темплейт для записи
        const markdown = new MarkdownTemplate(tree, libName, fullPath);
        const content = markdown.createMarkdown();
        saveToFile(
          content,
          changeFileExtension(fullPath, "md"),
          path.join(outputDir, baseFileNameWithoutExt(fullPath)),
        );
      }
    });
  });
});
