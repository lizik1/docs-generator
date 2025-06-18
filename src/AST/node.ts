export const nodeNames = {
    block: "Block",
    qmlProperty: "QmlProperty",
    qmlSignal: "QmlSignal",
    qmlMethod: "QmlMethod",
    type: "Type",
    fullObjectName: "FullObjectName",
    scopeNameNode: "ScopeNameNode",
    nameNode: "NameNode",
    description: "Description",
    note: "Note",
    text: "Text",
    seeAlso: "SeeAlso",
    reference: "Reference",
    leftBracketNode: "LeftBracketNode",
    rightBracketNode: "RightBracketNode",
    groupNode: 'groupNode'
}

export class Node {
    type: string;
    value: string | null;
    children: Node[];

    constructor(type: string, value: string | null = null) {
        this.type = type;
        this.value = value;
        this.children = [];
    }

    addChild(child: Node) {
        this.children.push(child);
    }
}

export class BlockNode extends Node {
    constructor() {
        super(nodeNames.block);
    }
}

export class GroupNode extends Node {
    constructor(name: string) {
        super(nodeNames.groupNode, name);
    }
}


export class QmlPropertyNode extends Node {
    constructor() {
        super(nodeNames.qmlProperty);
    }
}

export class QmlSignalNode extends Node {
    constructor() {
        super(nodeNames.qmlSignal);
    }
}

export class QmlMethodNode extends Node {
    constructor() {
        super(nodeNames.qmlMethod);
    }
}

export class TypeNode extends Node {
    constructor(typeName: string) {
        super(nodeNames.type, typeName);
    }
}

export class FullObjectNameNode extends Node {
    constructor() {
        super(nodeNames.fullObjectName);
    }
}

export class ScopeNameNode extends Node {
    constructor(name: string) {
        super(nodeNames.scopeNameNode, name);
    }
}

export class NameNode extends Node {
    constructor(name: string) {
        super(nodeNames.nameNode, name);
    }
}


export class DescriptionNode extends Node {
    constructor() {
        super(nodeNames.description);
    }
}

export class NoteNode extends Node {
    constructor() {
        super(nodeNames.note);
    }
}

export class TextNode extends Node {
    constructor(type: string, text: string) {
        super(type, text);
    }
}

export class SeeAlsoNode extends Node {
    constructor() {
        super(nodeNames.seeAlso);
    }
}

export class ReferenceNode extends Node {
    constructor() {
        super(nodeNames.reference);
    }
}

export class LeftBracketNode extends Node {
    constructor(text: string) {
        super(nodeNames.leftBracketNode, text);
    }
}

export class RightBracketNode extends Node {
    constructor(text: string) {
        super(nodeNames.rightBracketNode, text);
    }
}




