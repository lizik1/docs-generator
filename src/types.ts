
export type ObjectType = {
    objects: Object[]
    description?: string | null,
    sa?: SaType[] | null,
    note?: string | null,
    group?: string | null
}


export type Object = {
    name: string | null,
    type?: string  | null,
    scope: string | null,
    lb?: string | null,
    rb?: string | null
}

export type SaType = {
    class: string,
    prop: string
}