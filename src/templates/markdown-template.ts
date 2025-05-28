import { Node } from "../AST/node";
import { ObjectType, Object } from "../types";
import { extractMethods } from "./extract-methods";
import { extractProperties } from "./extract-properties";
import { extractSignals } from "./extract-signals";

const propsKeys = {
    qmlProperties: "qmlProperties",
    qmlSignals: "qmlSignals",
    qmlMethods: "qmlMethods"

};

// класс для записи данных в md
export default class MarkdownTemplate {
    tree: Node;

    constructor(tree: Node) {
        this.tree = tree;
    }

    createMarkdown() {
        const props: { [key: string]: any } = {};
        const propertiesLst = extractProperties(this.tree);
        const signalsLst = extractSignals(this.tree);
        const methodsLst = extractMethods(this.tree);

        propertiesLst ? props[propsKeys.qmlProperties] = propertiesLst : {};
        signalsLst ? props[propsKeys.qmlSignals] = signalsLst : {};
        methodsLst ? props[propsKeys.qmlMethods] = methodsLst : {};

        return this.insertIntoTemplate(props)

    }

    insertIntoTemplate(props: { [key: string]: any }): string {
        return (
            [
                props.qmlProperties && this.renderQmlPropertyContents(props.qmlProperties).trim() ? this.renderQmlPropertyContents(props.qmlProperties).trim() : null,
                props.qmlSignals && this.renderSignalsContents(props.qmlSignals).trim() ? this.renderSignalsContents(props.qmlSignals).trim() : null,
                props.qmlMethods && this.renderMethodsContents(props.qmlMethods).trim() ? this.renderMethodsContents(props.qmlMethods).trim() : null,
                props.qmlProperties && this.renderQmlPropertyDescription(props.qmlProperties) ? this.renderQmlPropertyDescription(props.qmlProperties).trim() : null,
                props.qmlSignals && this.renderSignalsDescription(props.qmlSignals) ? this.renderSignalsDescription(props.qmlSignals).trim() : null,
                props.qmlMethods && this.renderMethodsDescription(props.qmlMethods) ? this.renderMethodsDescription(props.qmlMethods).trim() : null
            ]
                .filter(Boolean)
                .join('\n\n')
        );
    }

    renderSignalsContents(signalsLst: ObjectType[]): String {
        let signalsContents = `## Сигналы { #signals } `.trim() + '\n'
        signalsContents += signalsLst.map((signal) => {
            if (signal.group) {
                return (
                    `* [${signal.group}](#${signal.group}-signal)` + `\n` +
                    `${signal.objects.map((object: Object) => {
                        return (`\t* [${object.name}](#${object.name}-signal)`)
                    }).join("\n")
                    } `
                )
            }
            else {
                return (
                    `* [${signal.objects[0].name}](#${signal.objects[0].name}-signal) `
                );
            }
        }
        ).join("\n");

        return signalsContents;
    }

    renderSignalsDescription(signalsLst: ObjectType[]): String {
        let signalsDescription = `## Описание сигналов { #описание-сигналов } \n`
        signalsDescription += signalsLst.map((signal) => {
            return `\`\`\`qml { #${signal.objects[0]}-signal }
                ${signal.objects[0].name}` + 
                `\`\`\``.trim() + '\n'
                +
                `${signal.description}`.trim()
        }).join("\n")
        return signalsDescription;
    }

    renderMethodsContents(methodsLst: ObjectType[]): String {
        let methodContents = `## Методы { #methods } `.trim() + '\n'
        methodContents += methodsLst.map((method) => {
            if (method.group) {
                return (
                    `* [${method.group}](#${method.group}-method)` + `\n` +
                    `${method.objects.map((object: Object) => {
                        return (`\t* [${object.name}${object.lb ? object.lb : ''}${object.rb ? object.rb : ''}](#${object.name}-method) : ${object.type}`)
                    }).join("\n")
                    } `
                )
            }
            else {
                return (
                    `* [${method.objects[0].name}${method.objects[0].lb ? method.objects[0].lb : ''}${method.objects[0].rb ? method.objects[0].rb : ''}](#${method.objects[0].name}-method)`
                );
            }
        }
        ).join("\n");
        return methodContents;
    }

    renderMethodsDescription(methodsLst: ObjectType[]): String {
        let methodsDescription = `## Описание методов { #описание-методов } \n`
        methodsDescription += methodsLst.map((method) => {
            return `\`\`\`qml { #${method.objects[0].name}-prop }
                ${method.objects[0].name}${method.objects[0].lb ? method.objects[0].lb : ''}${method.objects[0].rb ? method.objects[0].rb : ''}
                \`\`\``.trim() + '\n'
                +
                `${method.description}`.trim();
        }).join("\n")
        return methodsDescription;
    }


    renderQmlPropertyContents(propertiesLst: ObjectType[]): String {
        let propertiesAnnotation = `## Свойства { #properties } `.trim() + '\n'
        propertiesAnnotation += propertiesLst.map((property) => {
            if (property.group) {
                return (
                    `* [${property.group}](#${property.group}-prop)` + `\n` +
                    `${property.objects.map((object: Object) => {
                        return (`\t* [${object.name}](#${object.scope}-prop) : ${object.type}`)
                    }).join("\n")
                    } `
                )
            }
            else {
                return (
                    `* [${property.objects[0].name}](#${property.objects[0].scope}-prop) : ${property.objects[0].type} `
                );
            }
        }
        ).join("\n");
        return propertiesAnnotation;
    }

    renderQmlPropertyDescription(properties_list: ObjectType[]): String {
        let propertiesDescription = `## Описание свойств { #описание-свойств } \n`
        propertiesDescription += properties_list.map((prop) => {
            return `\`\`\`qml { #${prop.objects[0]}-prop }
                ${prop.objects[0].name} : ${prop.objects[0].type}
                \`\`\``.trim() + '\n'
                +
                `${prop.description}`.trim();
        }).join("\n")
        return propertiesDescription;
    }

}


