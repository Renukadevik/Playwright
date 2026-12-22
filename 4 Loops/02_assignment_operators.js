// 02_assignment_operators.js
// Assignment operators assign values to variables. Use: updating values.

let x = 10;            // = assign
console.log('start:', x);   // start: 10

x += 5;                // x = x + 5
console.log('after x += 5:', x);   // after x += 5: 15

x -= 2;                // x = x - 2
console.log('after x -= 2:', x);   // after x -= 2: 13

x *= 2;                // x = x * 2
console.log('after x *= 2:', x);   // after x *= 2: 26

x /= 2;                // x = x / 2
console.log('after x /= 2:', x);   // after x /= 2: 13

console.log('----------------------');

// Example from operators.js (each line prints the new value of a)
let a = 10;
console.log(a += 5);   // 15  (a = a + 5 = 15)
console.log(a -= 10);  // 5   (a = a - 10 = 5)
console.log(a *= 2);   // 10  (a = a * 2 = 10)
console.log(a /= 4);   // 2.5 (a = a / 4 = 2.5)

console.log('----------------------');

// Real-time example: a test counter that keeps a running total
let passedTests = 0;
passedTests += 3;      // 3 tests passed in module 1
passedTests += 5;      // 5 more passed in module 2
console.log('Passed tests:', passedTests);   // Passed tests: 8

// Expected output:
// start: 10
// after x += 5: 15
// after x -= 2: 13
// after x *= 2: 26
// after x /= 2: 13
// ----------------------
// 15
// 5
// 10
// 2.5
// ----------------------
// Passed tests: 8
