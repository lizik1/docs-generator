import { ObjectType } from "../types";
import { Node, nodeNames } from "../AST/node"


/**
 * Метод для извлечения свойств
 *
 * @param tree - дерево
 */
export function extractProperties(tree: Node): ObjectType[] | undefined {
    const properties: ObjectType[] = [];

    function recurse(node: Node) {
        let name: string | null = null;
        let type: string | null = null;
        let scope: string | null = null;
        let group: string | null = null;
        let desc: Node | null = null;
        let sa: Node | null = null;
        let note: Node | null = null;

        if (node.type === nodeNames.block) {
            const groupNode = node.children?.find(c => c.type === nodeNames.groupNode)
            group = groupNode?.value ?? null;
            if (groupNode) {
                const qmlProps = groupNode.children?.filter(c => c.type === nodeNames.qmlProperty)
                qmlProps.map((qmlProp) => {

                    type = qmlProp.children?.find(c => c.type === nodeNames.type)?.value ?? null;
                    const fullNameNode = qmlProp.children?.find(c => c.type === nodeNames.fullObjectName);
                    if (fullNameNode && fullNameNode.children) {
                        name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null;
                        scope = (fullNameNode.children?.find(c => c.type === nodeNames.scopeNameNode))?.value ?? null;
                    }

                    desc = node.children?.find(c => c.type === nodeNames.description) ?? null;
                    note = node.children?.find(c => c.type === nodeNames.note) ?? null;
                    sa = node.children?.find(c => c.type === nodeNames.seeAlso) ?? null;

                    const currentGroup = properties.find(property => property.group === group);
                    if (group && currentGroup) {
                        currentGroup.objects.push({ name: name, type: type, scope: scope })
                    }
                    else {
                        if (name && type && scope) {
                            properties.push({ objects: [{ name: name, type: type, scope: scope }], group: group, description: desc, sa: sa, note: note });
                        }
                    }

                })

            }

            else {
                const qmlProp = node.children?.find(c => c.type === nodeNames.qmlProperty);
                if (qmlProp) {
                    type = qmlProp.children?.find(c => c.type === nodeNames.type)?.value ?? null;
                    const fullNameNode = qmlProp.children?.find(c => c.type === nodeNames.fullObjectName);
                    if (fullNameNode && fullNameNode.children) {
                        name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null
                        scope = (fullNameNode.children?.find(c => c.type === nodeNames.scopeNameNode))?.value ?? null
                    }

                    desc = node.children?.find(c => c.type === nodeNames.description) ?? null;
                    note = node.children?.find(c => c.type === nodeNames.note) ?? null;
                    sa = node.children?.find(c => c.type === nodeNames.seeAlso) ?? null;

                    if (name && type && scope) {
                        properties.push({ objects: [{ name: name, type: type, scope: scope }], group: group, description: desc, sa: sa, note: note });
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

    return properties.length > 0 ? properties : undefined;
}