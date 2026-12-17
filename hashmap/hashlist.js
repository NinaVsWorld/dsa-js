class HashNode {
    constructor() {
        this.key = null;
        this.value = null;
        this.next = null;
    }
}

export class HashList {
    constructor() {
        this._head = null;
    }

    append(key, value) {
        if (this._head === null) {
            const newNode = new HashNode();
            newNode.key = key;
            newNode.value = value;
            this._head = newNode;
        } else {
            let current = this._head;

            while (current.next !== null) {
                current = current.next;
            }

            const newNode = new HashNode();
            newNode.key = key;
            newNode.value = value;
            current.next = newNode;
        }
    }

    find(key) {
        let current = this._head;
        while (current !== null) {
            if (current.key === key) {
                return current;
            }
            current = current.next;
        }
        return;
    }
}