// 06_function_expression.js
// Week 2 Day 1: function expression (anonymous function stored in a variable).
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml, function.js)

// Not hoisted like a named function: calling it before this line gives
// "ReferenceError: Cannot access 'login' before initialization"
// login();

let login = function () {
    console.log('Login successful');
};
login();

// With parameters and return
let multiply = function (x, y) {
    return x * y;
};
console.log('multiply(4, 5):', multiply(4, 5));   // 20

// The variable holds the function itself
console.log('typeof multiply:', typeof multiply);   // function
