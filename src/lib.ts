import path from "node:path";

import * as fs from "fs";

/**
 * Метод для чтения содержимого файла
 * @param filePath - путь к файлу
 */
export function readFile(filePath: string): string {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    return data;
  } catch (error: any) {
    console.error(`Ошибка при чтении файла: ${error.message}`);
    throw error;
  }
}

/**
 * Метод для сохранения в файл
 * @param content - контент для сохранения
 * @param fileName - имя файла для сохранения
 * @param filePath - путь к файлу
 */
export function saveToFile(content: string, fileName: string, filePath = "") {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFile(path.join(filePath, fileName), content, (err) => {
    if (err) {
      console.error("Ошибка при записи файла:", err);
      return;
    }
  });
}

/**
 * Метод для получения имени файла без пути
 * @param filePath - название пути
 */
export function baseFileName(filePath: string): string {
  return path.basename(filePath);
}

/**
 * Имя файла без пути и расширения
 * @param filePath
 */
export function baseFileNameWithoutExt(filePath: string): string {
  return path.basename(filePath, baseFileExt(filePath));
}

/**
 * Расширение файла
 * @param filePath
 */
export function baseFileExt(filePath: string): string {
  return path.extname(filePath);
}

/**
 * Метод для изменения расширения файла
 * @param fileName - имя файла
 * @param newExtension - нужное расширение
 */
export function changeFileExtension(fileName: string, newExtension: string) {
  const basename = path.basename(fileName, path.extname(fileName));
  return `${basename}.${newExtension}`;
}

/**
 * Метод для удаления лишних пробелов в тексте
 * @param text - текст
 */
export function dedent(text: string) {
  const lines = text.split("\n");
  let inCodeBlock = false;
  return lines
    .map((line) => {
      if (line.trim().startsWith("```")) {
        inCodeBlock = !inCodeBlock;
        return line.trimStart();
      }
      return inCodeBlock ? line : line.trimStart();
    })
    .join("\n");
}
