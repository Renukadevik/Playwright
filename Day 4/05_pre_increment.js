// 05_pre_increment.js
// Unary operators work on a single operand.
// Pre-increment (++a): increments FIRST, and then the updated value is used.
// Use: clicks, steps, iterations

// Example from the Day 4 readme
let a = 5;
console.log(++a);    // 6  -> a becomes 6 first, then 6 is printed
console.log(a);      // 6

console.log('----------------------');

// Example from operators.js
let x = 5;
console.log(++x);    // 6
console.log(x);      // 6

console.log('----------------------');

// Real-time example: counting a click before showing the count
let clicks = 0;
console.log('Click count:', ++clicks);   // Click count: 1
console.log('Click count:', ++clicks);   // Click count: 2

// Compare with post-increment (x++): see 06_post_increment.js

// Expected output:
// 6
// 6
// ----------------------
// 6
// 6
// ----------------------
// Click count: 1
// Click count: 2
