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