// comparison_operators.js
// ==  (double equals): compares VALUES only, after type coercion
//                      (JavaScript converts both sides to the same type first)
// === (triple equals): compares VALUE and TYPE strictly (no conversion)
// Tip: prefer === in your code and tests.

// 1. Number vs string with == -> true (the string "10" is converted to the number 10)
let a = 10;
let b = "10";
console.log(a == b);    // true

// 2. Number vs string with === -> false (number and string are different types)
console.log(a === b);   // false

// 3. Same value AND same type -> both are true
let c = 10;
console.log(a == c);    // true
console.log(a === c);   // true

// 4. Number vs boolean
let d = true;
console.log(1 == d);    // true  (true is converted to 1)
console.log(1 === d);   // false (number vs boolean)
