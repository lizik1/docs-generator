import { ObjectType } from "../types";
import { Node, nodeNames } from "../AST/node"

export function extractSignals(tree: Node): ObjectType[] | undefined {
    const signals: ObjectType[] = [];

    function recurse(node: Node) {
        let name: string | null = null;
        let scope: string | null = null;
        let group: string | null = null;
        let desc: string | null = null;
        let sa: string | null = null;
        let note: string | null = null;

        if (node.type === nodeNames.block) {
            const groupNode = node.children?.find(c => c.type === nodeNames.groupNode)
            group = groupNode?.value ?? null;
            if (groupNode) {
                const qmlSignals = groupNode.children?.filter(c => c.type === nodeNames.qmlSignal)
                qmlSignals.map((qmlSignal) => {

                    const fullNameNode = qmlSignal.children?.find(c => c.type === nodeNames.fullObjectName);
                    if (fullNameNode && fullNameNode.children) {
                        name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null;
                        scope = (fullNameNode.children?.find(c => c.type === nodeNames.scopeNameNode))?.value ?? null;
                    }

                    desc = node.children?.find(c => c.type === nodeNames.description)?.children.find(c => c.type === nodeNames.text)?.value ?? null;

                    const currentGroup = signals.find(signal => signal.group === group);
                    if (group && currentGroup) {
                        currentGroup.objects.push({ name: name, scope: scope })
                    }
                    else {
                        if (name && scope) {
                            signals.push({ objects: [{ name: name, scope: scope }], group: group, description: desc, sa: sa, note: note });
                        }
                    }

                })

            }

            else {
                const qmlSignal = node.children?.find(c => c.type === nodeNames.qmlSignal);
                if (qmlSignal) {
                    const fullNameNode = qmlSignal.children?.find(c => c.type === nodeNames.fullObjectName);
                    if (fullNameNode && fullNameNode.children) {
                        name = (fullNameNode.children?.find(c => c.type === nodeNames.nameNode))?.value ?? null
                        scope = (fullNameNode.children?.find(c => c.type === nodeNames.scopeNameNode))?.value ?? null
                    }
                }
                desc = node.children?.find(c => c.type === nodeNames.description)?.children.find(c => c.type === nodeNames.text)?.value ?? null;

                if (name && scope) {
                    signals.push({ objects: [{ name: name, scope: scope }], group: group, description: desc, sa: sa, note: note });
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

    return signals.length > 0 ? signals : undefined;
}