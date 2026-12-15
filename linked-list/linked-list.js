class Node {
  constructor() {
    this.value = null;
    this.nextNode = null;
  }
}

export class LinkedList {
  constructor() {
    // head pointer is null, as default
    this._head = null;
  }

  append(value) {
    // if the head node's value and next are null, set value
    if (this._head === null) {
      const newNode = new Node();
      newNode.value = value;
      this._head = newNode;
      return;
    }
    else {
        // traversal pointer; must always keep track of the "true" head
        let current = this._head;

        // if current nextNode is not null, loop until we find one that's null, then append
        while (current.nextNode !== null) {
        current = current.nextNode;
        }

        const newNode = new Node();
        newNode.value = value;
        current.nextNode = newNode;
    }
  }

  prepend(value) {
    const newHead = new Node();
    newHead.value = value;

    // create temp pointer to point to current head
    const temp = this._head;

    // set head pointer to newNode
    this._head = newHead;

    // set head nextNode to temp (old head)
    this._head.nextNode = temp;
  }

  size() {
    let count = 0;
    let current = this._head;

    // loop while the node isn't null
    while (current !== null) {
      count++;
      current = current.nextNode;
    }

    return count;
  }

  head() {
    if (this._head === null) return;
    return this._head.value;
  }

  tail() {
    if (this._head === null) return;
    let current = this._head;

    while (current.nextNode !== null) {
      current = current.nextNode;
    }

    return current.value;
  }

  at(index) {
    if (index < 0) return;

    let count = 0;
    let current = this._head;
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
    let current = this._head;
    if (current === null) return;

    // set head to current nextNode
    this._head = current.nextNode;
    return current.value;
  }

  contains(value) {
    let current = this._head;
    while (current !== null) {
      if (current.value === value) return true;
      current = current.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let current = this._head;
    let index = 0;
    while (current !== null) {
      if (current.value === value) return index;
      current = current.nextNode;
      index++;
    }
    return -1;
  }

  toString() {
    let current = this._head;
    let nodeString = "";

    // return empty string if list is empty
    if (current === null) return nodeString;

    while (current !== null) {
      nodeString += `( ${current.value} ) -> `;
      current = current.nextNode;
    }

    nodeString += "null";
    return nodeString;
  }

  insertAt(index, ...values) {
    if (index < 0 || index > this.size()) {
        throw new RangeError('Index out of bounds');
    }

    let currentIndex = 0;
    let before = null;
    let current = this._head;

    // if values array is empty, do nothing
    if (values.length <= 0) return;

    // index = 0 case
    if (index === 0) {
        for (let i = values.length - 1; i >= 0; i--) {
            this.prepend(values[i]);
        }
    }
    else {
        while (currentIndex < index) {
            before = current;
            current = current.nextNode;
            currentIndex++;
        }

        // insert new node(s) between before and current
        for (const value of values) {
            const newNode = new Node();
            newNode.value = value;

            before.nextNode = newNode;
            before = newNode;
            before.nextNode = current;
        }
    }
  }

  /**
   * 
   * prepend(value) {
    const newHead = new Node();
    newHead.value = value;

    // create temp pointer to point to current head
    const temp = this._head;

    // set head pointer to newNode
    this._head = newHead;

    // set head nextNode to temp (old head)
    this._head.nextNode = temp;
  }} index 
   */

  removeAt(index) {
    if (index < 0 || index >= this.size()) {
        throw new RangeError('Index out of bounds');
    }

    let currentIndex = 0;
    // keeps track of previous node
    let before = null;
    let current = this._head;

    // index = 0 case
    if (index === 0) {
        this._head = current.nextNode;
        current.nextNode = null;
    }
    else {
        while (currentIndex < index) {
            before = current;
            current = current.nextNode;
            currentIndex++;
        }

        before.nextNode = current.nextNode;
        current.nextNode = null;
    }
  }
}
