console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER + 1, Number.MAX_SAFE_INTEGER + 2);
console.log(100000000000000009);

console.log(9007199254740992===9007199254740993);
console.log(9007199254740994===9007199254740995);


// ---------

// slice() returns a new string; the original text is untouched
var text = "hello world";
var part = text.slice(0, 5);
console.log(text, "|", part);   // hello world | hello

// Undeefined 

// A function with no return statement gives back undefined
function greet() { console.log("hello"); }
var result = greet();   // prints: hello
console.log(result);    // prints: undefined


// Ojbect

person = { name: "John", age: 30, city: "New York" };
console.log(person.name); // John
console.log(person.age);  // 30
console.log(person.city); // New York

copy = person; // copy by reference
copy.name = "Jane"; // change the name property of the copy object
console.log(person.name); // Jane (the original object is also changed)


console.log("-------------------"); 
function greet() {
    console.log(3 + 5);
    }

function add(a, b) {
    return a + b;
    }
greet(); // prints: 8
const fromGreet = greet();
console.log(fromGreet); 


/* const fromGreet = greet(); // the value of fromGreet is undefined because greet() does not return anything

const fromAdd = add(3, 5); // the value of fromAdd is 8 because add() returns the sum of a and b

console.log(fromGreet); // prints: undefined
console.log(fromAdd); // prints: 8
 */


