// 06_post_increment.js
// Post-increment (a++): uses the CURRENT value first, and then increments.
// Use: clicks, steps, iterations

// Example from the Day 4 readme
let x = 10;
console.log(x++);    // 10 -> the old value 10 is printed, then x becomes 11
console.log(x);      // 11

console.log('----------------------');

// Example from operators.js (x is 5 after ++x there)
let n = 6;
console.log(n++);    // 6 (prints 6, then n becomes 7)
console.log(n);      // 7

console.log('----------------------');

// Pre vs post side by side
let p = 5;
let q = 5;
console.log(++p);    // 6 (increase first, prints updated value)
console.log(q++);    // 5 (use first, prints old value)
console.log(p, q);   // 6 6 (both are 6 afterwards)

//  | Type  | Action         | Output behavior      |
//  | ++i   | increase first | prints updated value |
//  | i++   | use first      | prints old value     |

// Expected output:
// 10
// 11
// ----------------------
// 6
// 7
// ----------------------
// 6
// 5
// 6 6
