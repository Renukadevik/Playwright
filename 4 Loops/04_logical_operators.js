// 04_logical_operators.js
// Logical operators combine multiple conditions.
// && AND: true only when BOTH sides are true
// || OR : true when AT LEAST ONE side is true
// !  NOT: flips true to false and false to true
// Use: multiple condition checks

console.log(true && true);    // true  (AND)
console.log(true || false);   // true  (OR)
console.log(!true);           // false (NOT)

console.log('----------------------');

// Examples from operators.js
console.log(true && false);   // false
console.log(!false);          // true

console.log('----------------------');

// Readme example: age >= 18 && age <= 60
let age = 25;
console.log(age >= 18 && age <= 60);   // true

age = 65;
console.log(age >= 18 && age <= 60);   // false (65 is more than 60)

console.log('----------------------');

// Real-time QA example from operators.js: login form validation
let usernameEntered = true;
let passwordEntered = true;

if (usernameEntered && passwordEntered) {
    console.log('proceed to login');
} else {
    console.log('Fill all fields');
}
// proceed to login

passwordEntered = false;   // user forgot the password
if (usernameEntered && passwordEntered) {
    console.log('proceed to login');
} else {
    console.log('Fill all fields');
}
// Fill all fields

// Expected output:
// true
// true
// false
// ----------------------
// false
// true
// ----------------------
// true
// false
// ----------------------
// proceed to login
// Fill all fields
