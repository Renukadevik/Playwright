// 07_arrow_function.js
// Week 2 Day 1: arrow functions and external input with process.argv.
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml, function.js)
// Try: node 07_arrow_function.js 100 18

// Arrow function with no parameters
let funArrow = () => {
    console.log('Hello Team I am an arrow function');
};
funArrow();

// Implicit return: one expression, no { } and no return keyword
const getTotalPrice = (price, tax) => price + tax;

// Explicit return: use { } and the return keyword
const add = (a, b) => {
    return a + b;
};
console.log('add(15, 25):', add(15, 25));   // 40

console.log('----------------------');

// process.argv: [node path, script path, arg1, arg2, ...]
// Default values are used when no arguments are passed
let priceValue = process.argv[2] !== undefined ? Number(process.argv[2]) : 50;
let taxValue = process.argv[3] !== undefined ? Number(process.argv[3]) : 9;

console.log('arguments passed:', process.argv.slice(2));
console.log('total price:', getTotalPrice(priceValue, taxValue));
