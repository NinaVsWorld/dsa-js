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
    const mid = Math.round((start + end) / 2);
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

  deleteItem(value) {
    return this.#deleteItemHelper(this.root, value);
  }

  #deleteItemHelper(root, value) {
    if (root === null) return root;

    if (value < root.data) {
      root.left = this.#deleteItemHelper(root.left, value);
    } else if (value > root.data) {
      root.right = this.#deleteItemHelper(root.right, value);
    } else {
      // if root has 0 or 1 child
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;

      // if root has two children
      const successor = this.#getSucessor(root);
      // swap the root with its sucessor
      root.data = successor.data;
      root.right = this.#deleteItemHelper(root.right, root.data);
    }
    return root;
  }

  #getSucessor(current) {
    current = current.right;
    while (current !== null && current.left !== null) {
      current = current.left;
    }
    return current;
  }

  levelOrderForEach(callback) {
    if (this.levelOrderForEach.arguments.length === 0) {
      throw new Error("Callback function is required.");
    }

    this.#levelOrderForEachHelper(callback, this.root);
  }

  // BFS
  #levelOrderForEachHelper(cb, root) {
    if (root === null) return;
    const queue = [];
    queue.push(root);

    while (queue.length > 0) {
      const node = queue.shift();
      cb(node.data);

      // push node's children into queue
      if (node.left !== null) {
        queue.push(node.left);
      }

      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  }

  // DFS
  preOrderForEach(callback) {
    if (this.preOrderForEach.arguments.length === 0) {
      throw new Error("Callback function required.");
    }

    this.#preOrderForEachHelper(callback, this.root);
  }

  #preOrderForEachHelper(cb, root) {
    if (root == null) return;
    cb(root.data);
    this.#preOrderForEachHelper(cb, root.left);
    this.#preOrderForEachHelper(cb, root.right);
  }

  inOrderForEach(callback) {
    if (this.inOrderForEach.arguments.length === 0) {
      throw new Error("Callback function required.");
    }

    this.#inOrderForEachHelper(callback, this.root);
  }

  #inOrderForEachHelper(cb, root) {
    if (root === null) return;
    this.#inOrderForEachHelper(cb, root.left);
    cb(root.data);
    this.#inOrderForEachHelper(cb, root.right);
  }

  postOrderForEach(callback) {
    if (this.postOrderForEach.arguments.length === 0) {
      throw new Error("Callback function required.");
    }

    this.#postOrderForEachHelper(callback, this.root);
  }

  #postOrderForEachHelper(cb, root) {
    if (root === null) return;
    this.#postOrderForEachHelper(cb, root.left);
    this.#postOrderForEachHelper(cb, root.right);
    cb(root.data);
  }

  depth(value) {
    return this.#depthHelper(value, this.root);
  }

  #depthHelper(value, root, counter = 0) {
    if (root === null) return;
    if (root.data === value) return counter;

    if (value < root.data) {
      counter++;
      return this.#depthHelper(value, root.left, counter);
    }

    if (value > root.data) {
      counter++;
      return this.#depthHelper(value, root.right, counter);
    }
  }

  height(value) {
    const foundNode = this.#findNode(value, this.root);
    if (foundNode === undefined) return;
    return this.#heightHelper(foundNode);
  }

  #findNode(value, root) {
    if (root === null) return;
    if (root.data === value) return root;

    if (value < root.data) {
      return this.#findNode(value, root.left);
    }

    if (value > root.data) {
      return this.#findNode(value, root.right);
    }
  }

  #heightHelper(foundRoot) {
    // leaf node
    if (foundRoot.left === null && foundRoot.right === null) return 0;

    // 1 subtree
    if (foundRoot.left === null && foundRoot.right !== null) {
      return 1 + this.#heightHelper(foundRoot.right);
    }

    if (foundRoot.right === null && foundRoot.left !== null) {
      return 1 + this.#heightHelper(foundRoot.left);
    }

    // 2 subtrees
    return (
      1 +
      Math.max(
        this.#heightHelper(foundRoot.left),
        this.#heightHelper(foundRoot.right),
      )
    );
  }

  isBalanced() {
    return this.#isBalancedHelper(this.root);
  }

  #isBalancedHelper(root) {
    if (root === null) return true;

    const lheight = this.#treeHeight(root.left);
    const rheight = this.#treeHeight(root.right);

    // compare heights of left and right subtrees
    if (Math.abs(lheight - rheight) > 1) return false;

    // if current node is balanced, recurse on children
    return (
      this.#isBalancedHelper(root.left) && this.#isBalancedHelper(root.right)
    );
  }

  #treeHeight(root) {
    if (root === null) return 0;
    return (
      1 + Math.max(this.#treeHeight(root.left), this.#treeHeight(root.right))
    );
  }

  rebalance() {
    const arr = [];
    const cb = (value) => arr.push(value);
    this.inOrderForEach(cb, this.root);
    this.root = this.#buildTree(arr);
  }
}

// testing
const tree = new Tree([50, 30, 70, 20, 40, 60, 80]);

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

tree.deleteItem(50);
prettyPrint(tree.root);
