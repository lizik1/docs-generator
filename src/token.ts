import TokenType from "./token-type";

/**
 * класс токена
 *
 * @param type - тип токена
 * @param text - содержимое токена
 * @param pos - позиция токена
 *
 */
export default class Token {
  constructor(
    public type: TokenType,
    public text: string,
    public pos: number,
  ) {}
}
