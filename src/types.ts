import { Node } from "./AST/node"

export type ObjectType = {
    objects: Object[]
    brief?: Node | null,
    description?: Node | null,
    sa?: Node | null,
    note?: Node | null,
    sections2?: Node | null,
    group?: string | null
}


export type Object = {
    name: string | null,
    type?: string  | null,
    scope?: string | null,
    lb?: string | null,
    rb?: string | null
}

export type SaType = {
    class: string,
    prop: string
}