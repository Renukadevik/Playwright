// 08_post_decrement.js
// Post-decrement (c--): uses the CURRENT value first, and then decrements.

// Example from the Day 4 readme
let c = 5;
console.log(c--);    // 5 -> the old value 5 is printed, then c becomes 4
console.log(c);      // 4

console.log('----------------------');

// Example from operators.js (y is 1 after --y there)
let y = 1;
console.log(y--);    // 1 (prints 1, then y becomes 0)
console.log(y);      // 0

console.log('----------------------');

// Real-time example: a countdown of retries
let retries = 3;
while (retries-- > 0) {          // checks the old value, then decrements
    console.log('Retry, remaining after this one:', retries);
}
// Retry, remaining after this one: 2
// Retry, remaining after this one: 1
// Retry, remaining after this one: 0

// Expected output:
// 5
// 4
// ----------------------
// 1
// 0
// ----------------------
// Retry, remaining after this one: 2
// Retry, remaining after this one: 1
// Retry, remaining after this one: 0
