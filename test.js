import { HashMap } from "./HashMap.js";

const test = new HashMap(16, 0.75);

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Length before resize:", test.length());
console.log("Capacity before resize:", test.capacity);

test.set('apple', 'dark red');
test.set('banana', 'light yellow');

console.log("Length after overwrites:", test.length());
console.log("Capacity after overwrites:", test.capacity);

test.set('moon', 'silver');

console.log("Length after resize:", test.length());
console.log("Capacity after resize:", test.capacity);

console.log("Get frog:", test.get('frog'));
console.log("Has lion:", test.has('lion'));
console.log("Remove hat:", test.remove('hat'));
console.log("Length after remove:", test.length());

console.log("Keys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());
