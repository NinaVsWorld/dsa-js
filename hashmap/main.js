import { HashMap } from "./hashmap.js";

const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

// overwriting a few nodes - num of entries should stay the same (12)
test.set("banana", "green");
test.set("grape", "green");
test.set("frog", "brown");

// 13th entry should grow the hashmap
test.set("moon", "silver");

// overwriting values in the expanded hashmap - num of entries should stay the same (13)
test.set("banana", "brown");
test.set("grape", "red");
test.set("frog", "orange");

// testing the other methods on the expanded hashmap
// returns 'pink'
console.log(test.get("kite"));

// returns true
console.log(test.has("ice cream"));

// removes lion - num of entries should be 12 and has() returns false
test.remove("lion");
console.log(test.length());
console.log(test.has("lion"));

// returns all (12) keys - no lion
console.log(test.keys());

// returns all (12) values - no golden
console.log(test.values());

// returns all (12) entries - no { lion, golden }
console.log(test.entries());

// nothing should be in the hashmap
test.clear();
console.log(test);
