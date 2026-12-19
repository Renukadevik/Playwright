// 03_comparison_operators.js (Day 4)
// Comparison operators compare values and always return true or false.
// Use: conditions in if/else and in loop conditions.

// == loose equality: checks only the value (converts the type first)
console.log(10 == "10");    // true

// === strict equality: checks both value AND data type
console.log(10 === "10");   // false

console.log(10 != 5);       // true
console.log(10 > 5);        // true
console.log(10 < 5);        // false
console.log(10 >= 10);      // true
console.log(10 <= 9);       // false

console.log('----------------------');

// Examples from operators.js
console.log(2 == '2');      // true
console.log(2 == true);     // false
console.log(1 == false);    // false
console.log(1 == true);     // true
console.log(null == undefined);   // true

console.log(2 === '2');     // false
console.log(null === undefined);  // false

console.log('----------------------');

// Real-time QA example: use the result of a comparison inside if/else
let expectedStatus = 200;
let actualStatus = 200;
if (actualStatus === expectedStatus) {
    console.log('Status check passed');   // Status check passed
} else {
    console.log('Status check failed');
}

// Tip: prefer === in tests, so "200" (string) never passes as 200 (number).
console.log(actualStatus === '200');   // false

// Expected output:
// true
// false
// true
// true
// false
// true
// false
// ----------------------
// true
// false
// false
// true
// true
// false
// false
// ----------------------
// Status check passed
// false
