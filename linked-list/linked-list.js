import { Node } from "./node.js";

class LinkedList {
    constructor() {
        // value and pointer are null, as default
        this.head = new Node();
    }

    append(value) {
        // if the head node's value and next are null, set value
        if (this.head.value === null && this.head.nextNode === null) {
            this.head.value = value;
            return; // return the node/head??
        }

        // if head nextNode is not null, loop until we find one that's null, then append
        while (this.head.nextNode !== null) {
            this.head = this.head.nextNode;
        }

        const newNode = new Node();
        newNode.value = value;
        this.head.nextNode = newNode;
        return; // return new node??
    }
}