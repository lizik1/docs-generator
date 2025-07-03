import { ObjectType } from "../types";
import { Node, nodeNames } from "../AST/node"


/**
 * Метод для извлечения qmlType из дерева
 *
 * @param tree - дерево
 */
export function extractQmlType(tree: Node): ObjectType[] | undefined {
    const qmlTypes: ObjectType[] = [];

    function recurse(node: Node) {
        let name: string | null = null;
        let inherits: string | null = null;
        let ingroup: string | null = null;
        let inqmlmodule: string | null = null;
        let brief: Node | null = null;
        let desc: Node | null = null;
        let sa: Node | null = null;
        let note: Node | null = null;
        let sections1: Node | null = null;
        let sections2: Node | null = null;

        if (node.type === nodeNames.block) {
            const qmlType = node.children?.find(c => c.type === nodeNames.qmlType);
            if (qmlType) {
                const fullNameNode = qmlType.children?.find(c => c.type === nodeNames.fullObjectName);
                if (fullNameNode && fullNameNode.children) {
                    name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null
                }

                brief = node.children?.find(c => c.type === nodeNames.brief) ?? null;
                desc = node.children?.find(c => c.type === nodeNames.description) ?? null;
                note = node.children?.find(c => c.type === nodeNames.note) ?? null;
                sa = node.children?.find(c => c.type === nodeNames.seeAlso) ?? null;
                sections2 = node.children?.find(c => c.type === nodeNames.sections2) ?? null;

                if (name) {
                    qmlTypes.push({ objects: [{ name: name }], brief: brief, description: desc, sa: sa, note: note, sections2: sections2 });
                }
            }
        }

        if (node.children) {
            for (const child of node.children) {
                recurse(child);
            }
        }
    }

    recurse(tree);

    return qmlTypes.length > 0 ? qmlTypes : undefined;
}