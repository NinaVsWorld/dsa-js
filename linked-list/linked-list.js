class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    // head pointer is null, as default
    this.head = null;
  }

  append(value) {
    // if the head node's value and next are null, set value
    if (this.head === null) {
      const newNode = new Node();
      newNode.value = value;
      this.head = newNode;
      return;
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
    return; // return new node??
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
    return;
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
    if (this.head === null) return;
    return this.head;
  }

  tail() {
    if (this.head === null) return;
    let current = this.head;

    while (current.nextNode !== null) {
      current = current.nextNode;
    }

    return current;
  }

  at(index) {
    if (index < 0) return;

    let count = 0;
    let current = this.head;
    while (count < index) {
        // early exit if the current node is null (end of linked list)
        if (current === null) return;
        current = current.nextNode;
        count++;
    }

    if (current === null) return;
    return current.value;
  }

  pop() {
    let current = this.head;
    if (current === null) return;

    // set head to current nextNode
    this.head = current.nextNode;
    return current.value;
  }

  contains(value) {
    let current = this.head;
    while (current !== null) {
        if (current.value === value) return true;
        current = current.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let current = this.head;
    let index = 0;
    while (current !== null) {
        if (current.value === value) return index;
        current = current.nextNode;
        index++;
    }
    return -1;
  }
}
