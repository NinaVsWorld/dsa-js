import { Tree } from "./bst.js";

function randomNumsArray(range) {
  const values = [];
  for (let i = 0; i < range; i++) {
    let x = Math.floor(Math.random() * 100);
    values.push(x);
  }
  return values;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const arr = randomNumsArray(8);
const tree = new Tree(arr);
prettyPrint(tree.root);

// confirm tree is balanced
console.log(tree.isBalanced());

// print all elements in level, pre, in, post order
const cb = (value) => process.stdout.write(`${value} `);

process.stdout.write("Level Order: ");
tree.levelOrderForEach(cb);
console.log();

process.stdout.write("Preorder: ");
tree.preOrderForEach(cb);
console.log();

process.stdout.write("Inorder: ");
tree.inOrderForEach(cb);
console.log();

process.stdout.write("Postorder: ");
tree.postOrderForEach(cb);
console.log();

// unbalance the tree
tree.insert(101);
tree.insert(167);
tree.insert(358);
prettyPrint(tree.root);

console.log(tree.isBalanced());

// rebalance the tree
tree.rebalance();
prettyPrint(tree.root);
console.log(tree.isBalanced());

process.stdout.write("Level Order: ");
tree.levelOrderForEach(cb);
console.log();

process.stdout.write("Preorder: ");
tree.preOrderForEach(cb);
console.log();

process.stdout.write("Inorder: ");
tree.inOrderForEach(cb);
console.log();

process.stdout.write("Postorder: ");
tree.postOrderForEach(cb);
console.log();
