// 07_pre_decrement.js
// Pre-decrement (--d): decrements FIRST, and then the updated value is used.

// Example from the Day 4 readme
let d = 5;
console.log(--d);    // 4 -> d becomes 4 first, then 4 is printed
console.log(d);      // 4

console.log('----------------------');

// Example from operators.js
let y = 2;
console.log(--y);    // 1
console.log(y);      // 1

console.log('----------------------');

// Real-time example: attempts left before an account gets locked
let attemptsLeft = 3;
console.log('Attempts left:', --attemptsLeft);   // Attempts left: 2
console.log('Attempts left:', --attemptsLeft);   // Attempts left: 1

// Expected output:
// 4
// 4
// ----------------------
// 1
// 1
// ----------------------
// Attempts left: 2
// Attempts left: 1
