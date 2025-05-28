import Token from "./token";
import { tokenTypesList, tokenNames } from "./token-type";

export default class Lexer {
    code: string;
    pos: number = 0;
    tokenList: Token[] = [];
    reading: boolean = false;

    constructor(code: string) {
        this.code = code;
    }

    lexAnalysis(): Token[] {
        while (this.nextToken()) {
            continue
        }
        return this.tokenList


    }

    nextToken(): boolean {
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
        // return false;
        throw new Error(`На позиции ${this.pos} обнаружена ошибка`);
    }
}