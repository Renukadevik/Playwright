// 01_arithmetic_operators.js
// Arithmetic operators are used for mathematical calculations.
// + addition, - subtraction, * multiplication, / division, % modulus (remainder)
// Use: calculations like age, marks, salary

// Examples from the Day 4 readme
console.log(10 + 5);   // 15 (addition)
console.log(10 - 5);   // 5  (subtraction)
console.log(10 * 5);   // 50 (multiplication)
console.log(10 / 5);   // 2  (division)
console.log(10 % 3);   // 1  (remainder)

console.log('----------------------');

// Examples from operators.js
console.log(12 + 13);  // 25 (addition)
console.log(15 - 5);   // 10 (subtraction)
console.log(2 * 3);    // 6  (multiplication)
console.log(10 / 2);   // 5  (division - returns the quotient)
console.log(10 % 3);   // 1  (modulus - returns the remainder)

console.log('----------------------');

// Real-time QA example: total marks and average
let marks1 = 78;
let marks2 = 85;
let marks3 = 92;
let total = marks1 + marks2 + marks3;
console.log('Total marks:', total);              // Total marks: 255
console.log('Average marks:', total / 3);        // Average marks: 85

// % is handy to find odd / even: even numbers give remainder 0
console.log(24 % 2);   // 0 -> even
console.log(25 % 2);   // 1 -> odd

// Expected output:
// 15
// 5
// 50
// 2
// 1
// ----------------------
// 25
// 10
// 6
// 5
// 1
// ----------------------
// Total marks: 255
// Average marks: 85
// 0
// 1
