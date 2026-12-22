// 02_string_concat_template.js
// Week 1 Day 5: Joining strings with + (concatenation) vs template literals ${}.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml and string.js)

// ============================================================
// 1. Concatenation with +
// ============================================================
// Example 1: join a test case name, a dash and an id
let testCase = 'Create a new Lead';
let testCaseId = 123;

let result = testCase + "-" + testCaseId;
console.log(result);   // Create a new Lead-123

// Example 2: + with a number turns the number into text and joins it
console.log('TC' + 5);          // TC5
console.log('5' + 5);           // 55  (joined as text)
console.log(5 + 5);             // 10  (both numbers, so added)

// Example 3: build a full name from two variables
let first = 'Ganesan';
let last = 'Sivaraman';
console.log(first + ' ' + last);   // Ganesan Sivaraman

console.log('----------------------');

// ============================================================
// 2. Template literal with backticks and ${}
// ============================================================
// ${} inserts the value of a variable, or the result of an expression.
// Example 1: the same test case id, written with a template literal
let result1 = `${testCase} - ${testCaseId}`;
console.log(result1);   // Create a new Lead - 123

// Example 2: an expression inside ${}
let price = 100;
let quantity = 3;
console.log(`Total price is ${price * quantity}`);        // Total price is 300
console.log("Total price is " + (price * quantity));      // Total price is 300 (same, but messier)

// Example 3: a method call inside ${}
console.log(`Welcome, ${first.toUpperCase()}!`);          // Welcome, GANESAN!

console.log('----------------------');

// ============================================================
// 3. Which is easier to read?
// ============================================================
let name = 'Ganesh';
let time = '10:30 AM';

console.log("User " + name + " has logged in at " + time);   // with +
console.log(`User ${name} has logged in at ${time}`);        // with template literal

// Template literals can also span multiple lines without \n
let report = `Test Report
Passed: 8
Failed: 2`;
console.log(report);

// QA use: build test names, messages and URLs with variables inside them.
let env = 'qa';
console.log(`https://${env}.agenticqa.io/login`);   // https://qa.agenticqa.io/login
