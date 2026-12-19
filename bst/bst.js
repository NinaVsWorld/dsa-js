class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(arr) {
    this.root = this.#buildTree(arr);
  }

  #buildTree(arr) {
    // sorts array in ascending order
    const compareFn = (a, b) => a - b;
    arr.sort(compareFn);

    // removes duplicates
    const uniqueArr = [...new Set(arr)];
    return this.#buildTreeHelper(uniqueArr, 0, uniqueArr.length - 1);
  }

  #buildTreeHelper(arr, start, end) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const treeRoot = new Node(arr[mid]);

    // recursively set left and right subtrees of treeRoot
    treeRoot.left = this.#buildTreeHelper(arr, start, mid - 1);
    treeRoot.right = this.#buildTreeHelper(arr, mid + 1, end);

    return treeRoot;
  }

  includes(value) {
    return this.#includesHelper(this.root, value);
  }

  #includesHelper(node, value) {
    if (node === null) return false;

    if (node.data === value) return true;

    if (value < node.data) {
      return this.#includesHelper(node.left, value);
    }

    if (value > node.data) {
      return this.#includesHelper(node.right, value);
    }
  }

  insert(value) {
    return this.#insertHelper(this.root, value);
  }

  #insertHelper(root, value) {
    if (root === null) {
      return new Node(value);
    }

    if (root.data === value) return root;

    if (value < root.data) {
      root.left = this.#insertHelper(root.left, value);
    }

    if (value > root.data) {
      root.right = this.#insertHelper(root.right, value);
    }

    return root;
  }
}

// testing
const tree = new Tree([1, 2, 3]);

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

tree.insert(4);
prettyPrint(tree.root);
