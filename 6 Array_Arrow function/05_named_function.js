// 05_named_function.js
// Week 2 Day 1: named function (function declaration), parameters vs arguments, console.log vs return.
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml, function.js)

// Named functions are hoisted: the call can come BEFORE the definition
launchApp();

function launchApp() {
    console.log('App launched');
}

// Six components:
// function -> keyword | add -> name | num1, num2 -> parameters
// { ... } -> body     | add(10, 20) -> call | 10, 20 -> arguments
function add(num1, num2) {       // num1, num2 are PARAMETERS
    console.log(num1 + num2);
}
add(10, 20);                     // 10, 20 are ARGUMENTS -> 30
add('Agentic', 'QA');             // strings are joined -> AgenticQA

console.log('----------------------');

// console.log vs return
function addAndPrint(a, b) {
    console.log(a + b);          // only prints; returns undefined
}

function addAndReturn(a, b) {
    return a + b;                // sends the value back; function ends here
    console.log('never runs');
}

let r1 = addAndPrint(2, 3);      // prints 5
console.log('stored from addAndPrint:', r1);    // undefined

let r2 = addAndReturn(2, 3);     // prints nothing
console.log('stored from addAndReturn:', r2);   // 5
console.log('reuse the result:', r2 * 10);      // 50
