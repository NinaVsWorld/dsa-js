import { LinkedList } from "./linked-list.js";

// example uses class syntax - adjust as necessary
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

// returns hamster
console.log(list.at(3));

// returns dog
console.log(list.pop());

// returns cat
console.log(list.head());

// returns turtle
console.log(list.tail());

// returns 5 (since dog was popped)
console.log(list.size());

// returns true
console.log(list.contains("snake"));

// returns false
console.log(list.contains("rabbit"));

// returns index 1 (since dog was popped)
console.log(list.findIndex("parrot"));

list.prepend("kangaroo");

// returns kangaroo
console.log(list.head());

list.removeAt(2);

// removes parrot
console.log(list.toString());

list.removeAt(0);

// removes kangaroo
console.log(list.toString());

// inserts at 0th index
list.insertAt(0, 10, 11);

// 10 is the new head
console.log(list.toString());

// --- NEW LIST TO TEST ---
const numList = new LinkedList();
numList.append(1);
numList.append(2);
numList.append(3);

numList.insertAt(1, 10, 11);

// returns 1 -> 10 -> 11 -> 2 -> 3
console.log(numList.toString());

numList.insertAt(0, 5, 6);

// returns 5 -> 6 -> 1 -> 10 -> 11 -> 2 -> 3
console.log(numList.toString());

numList.insertAt(7, 4);

// creates a newNode and inserts at the back of the list (basically an append)
console.log(numList.toString());

// returns 4
console.log(numList.tail());

const emptyList = new LinkedList();
emptyList.insertAt(0, 10, 11);

// returns 10 -> 11
console.log(emptyList.toString());

// returns 10
console.log(emptyList.head());
