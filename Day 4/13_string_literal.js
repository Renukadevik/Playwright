// 13_string_literal.js
// Strings: a sequence of characters.
//
// 1. String literal
// A string literal is a string value written directly in the code.
// It can use double quotes "", single quotes '' or backticks.

let name = "John";
let city = 'Chennai';
let greeting = `Welcome`;

console.log(name);         // John
console.log(city);         // Chennai
console.log(greeting);     // Welcome

console.log('----------------------');

// A string literal is a primitive: typeof gives "string"
console.log(typeof name);      // string
console.log(typeof city);      // string
console.log(typeof greeting);  // string

console.log('----------------------');

// Backticks make a template literal: ${} inserts the value of a variable
let user = "Ganesha";
console.log(`${greeting}, ${user} from ${city}!`);   // Welcome, Ganesha from Chennai!

// Real-time QA example: the expected message of a test, written as a literal
let expectedMessage = "Login successful";
console.log(expectedMessage === "Login successful");   // true

// Expected output:
// John
// Chennai
// Welcome
// ----------------------
// string
// string
// string
// ----------------------
// Welcome, Ganesha from Chennai!
// true
