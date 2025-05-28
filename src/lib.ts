import * as fs from 'fs';
import path from "node:path";


export function readFile(filePath: string): string {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return data;
  } catch (error: any) {
    console.error(`Ошибка при чтении файла: ${error.message}`);
    throw error;
  };
}

export function downloadFile(content: string, fileName: string, filePath = "") {
const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFile(path.join(filePath, fileName), content, (err) => {
    if (err) {
      console.error('Ошибка при записи файла:', err);
      return;
    }
  });
}

export const changeFileExtension = (filename: string, newExtension: string) => {
  const basename = path.basename(filename, path.extname(filename));
  return `${basename}.${newExtension}`;
}