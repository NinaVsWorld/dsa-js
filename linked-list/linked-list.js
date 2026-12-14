class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    // value and pointer are null, as default
    this.head = new Node();
  }

  append(value) {
    // if the head node's value and next are null, set value
    if (this.head.value === null && this.head.nextNode === null) {
      this.head.value = value;
      return this.head; // return the node/head??
    }

    // traversal pointer; must always keep track of the "true" head
    let current = this.head;

    // if current nextNode is not null, loop until we find one that's null, then append
    while (current.nextNode !== null) {
      current = current.nextNode;
    }

    const newNode = new Node();
    newNode.value = value;
    current.nextNode = newNode;
    return newNode; // return new node??
  }

  prepend(value) {
    const newHead = new Node();
    newHead.value = value;

    // create temp pointer to point to current head
    const temp = this.head;

    // set head pointer to newNode
    this.head = newHead;

    // set head nextNode to temp (old head)
    this.head.nextNode = temp;
    return this.head;
  }

  size() {
    let count = 0;
    let current = this.head;

    // loop while the node isn't null
    while (current !== null) {
      count++;
      current = current.nextNode;
    }

    return count;
  }

  head() {
    if (this.head.value === null && this.head.nextNode === null) return;
    return this.head;
  }

  tail() {
    if (this.head.value === null && this.head.nextNode === null) return;
    let current = this.head;

    while (current.nextNode !== null) {
        current = current.nextNode;
    }

    return current;
  }
}
