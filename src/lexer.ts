import Token from "./token";
import { tokenTypesList, tokenNames } from "./token-type";
import { readFile } from "./lib";



/**
 * Класс для лексичекого анализа текста. Формирует список токенов tokenList.
 * @param filePath - дочерняя нода
 * @field pos - позиция обрабатываемого токена
 * @field tokenList - список полученных токенов
 * @field reading - маркер чтения токенов. Устанавливается false вне блоков документации
 * @field code - содержимое файла
 */
export default class Lexer {
    private pos: number = 0;
    private tokenList: Token[] = [];
    private reading: boolean = false;
    private code: string;

    constructor(public filePath: string) {
        this.code = readFile(filePath);
    }


  /**
   * Метод для получения списка токенов
   */
    public getTokenList(): Token[] {
        return this.tokenList;
    }


    /**
     * Метод для лексического анализа
     */
    public lexAnalysis() {
        while (this.nextToken()) {
            continue
        }
    }


    /**
     * Метод для получения следующего токена
     */
    private nextToken(): boolean {
        if (this.pos >= this.code.length) {
            return false;
        }

        const tokenTypesValues = Object.values(tokenTypesList);
        for (let i = 0; i < tokenTypesValues.length; i++) {
            const tokenType = tokenTypesValues[i];
            const result = this.code.substring(this.pos).match(tokenType.regex);

            if (result && result[0]) {

                const token = new Token(tokenType, result[0], this.pos);
                this.pos += result[0].length;

                if (tokenType.name == tokenNames.blockStart) {
                    this.reading = true;
                }

                this.reading && this.tokenList.push(token);

                if (tokenType.name == tokenNames.blockEnd) {
                    this.reading = false;
                }
                return true;
            }

        }
        console.error(`На позиции ${this.pos} обнаружена ошибка ${this.code.substring(this.pos).split(' ')[0]}`)
        this.pos += this.code.substring(this.pos).split(' ')[0].length;
        return true;
    }
}