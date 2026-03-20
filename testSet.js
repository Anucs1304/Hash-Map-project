import { HashSet } from "./HashSet.js";

const set = new HashSet(16, 0.75);

set.add("apple");
set.add("banana");
set.add("carrot");
set.add("dog");
set.add("elephant");
set.add("frog");
set.add("grape");
set.add("hat");
set.add("ice cream");
set.add("jacket");
set.add("kite");
set.add("lion");

console.log("Size before resize:", set.size());
console.log("Capacity before resize:", set.capacity);

set.add("apple");
set.add("banana");

console.log("Size after overwrites:", set.size());
console.log("Capacity after overwrites:", set.capacity);

set.add("moon");

console.log("Size after resize:", set.size());
console.log("Capacity after resize:", set.capacity);

console.log("Has frog:", set.has("frog"));
console.log("Remove hat:", set.remove("hat"));
console.log("Size after remove:", set.size());

console.log("Keys:", set.keys());
