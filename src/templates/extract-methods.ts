import { ObjectType } from "../types";
import { Node, nodeNames } from "../AST/node"


/**
 * Метод для извлечения методов
 *
 * @param tree - дерево
 */
export function extractMethods(tree: Node): ObjectType[] | undefined {
    const methods: ObjectType[] = [];

    function recurse(node: Node) {
        let name: string | null = null;
        let scope: string | null = null;
        let lb: string | null = null;
        let rb: string | null = null;
        let group: string | null = null;
        let desc: Node | null = null;
        let sa: Node | null = null;
        let note: Node | null = null;

        if (node.type === nodeNames.block) {
            const groupNode = node.children?.find(c => c.type === nodeNames.groupNode)
            group = groupNode?.value ?? null;
            if (groupNode) {
                const qmlMethods = groupNode.children?.filter(c => c.type === nodeNames.qmlMethod)
                qmlMethods.map((qmlMethod) => {

                    const fullNameNode = qmlMethod.children?.find(c => c.type === nodeNames.fullObjectName);
                    if (fullNameNode && fullNameNode.children) {
                        name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null;
                        scope = (fullNameNode.children?.find(c => c.type === nodeNames.scopeNameNode))?.value ?? null;
                        lb = (fullNameNode.children?.find(c => c.type === nodeNames.leftBracketNode))?.value ?? null;
                        rb = (fullNameNode.children?.find(c => c.type === nodeNames.rightBracketNode))?.value ?? null;
                    }

                    desc = node.children?.find(c => c.type === nodeNames.description) ?? null;
                    note = node.children?.find(c => c.type === nodeNames.note) ?? null;
                    sa = node.children?.find(c => c.type === nodeNames.seeAlso) ?? null;


                    const currentGroup = methods.find(method => method.group === group);
                    if (group && currentGroup) {
                        currentGroup.objects.push({ name: name, scope: scope })
                    }
                    else {
                        if (name && scope) {
                            methods.push({ objects: [{ name: name, scope: scope, lb: lb, rb: rb }], group: group, description: desc, sa: sa, note: note });
                        }
                    }

                })

            }

            else {
                const qmlMethod = node.children?.find(c => c.type === nodeNames.qmlMethod);
                if (qmlMethod) {
                    const fullNameNode = qmlMethod.children?.find(c => c.type === nodeNames.fullObjectName);
                    if (fullNameNode && fullNameNode.children) {
                        name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null;
                        scope = (fullNameNode.children?.find(c => c.type === nodeNames.scopeNameNode))?.value ?? null;
                        lb = (fullNameNode.children?.find(c => c.type === nodeNames.leftBracketNode))?.value ?? null;
                        rb = (fullNameNode.children?.find(c => c.type === nodeNames.rightBracketNode))?.value ?? null;
                    }

                    desc = node.children?.find(c => c.type === nodeNames.description) ?? null;
                    note = node.children?.find(c => c.type === nodeNames.note) ?? null;
                    sa = node.children?.find(c => c.type === nodeNames.seeAlso) ?? null;

                    if (name && scope) {
                        methods.push({ objects: [{ name: name, scope: scope, lb: lb, rb: rb }], group: group, description: desc, sa: sa, note: note });
                    }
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

    return methods.length > 0 ? methods : undefined;
}