// 01_string_basics.js
// Week 1 Day 5: String basics - string literal vs String object, and escape characters.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml and string.js)
// A string is a sequence of characters, written inside quotes.

// ============================================================
// 1. String literal (a primitive)
// ============================================================
let companyName = 'AgenticQA';   // string literal (primitive)  
let firstName = 'Ganesh';        // string literal (primitive)  

console.log('typeof companyName:', typeof companyName);   // string

console.log(companyName == firstName);    // true  (same text)
console.log(companyName === firstName);   // true  (same text and same type)
// Primitive strings are compared by VALUE (the text itself).

console.log('----------------------');

// ============================================================
// 2. String object (created with new String())
// ============================================================
// We learn new String() not because we use it in real automation projects,
// but because it shows how JavaScript treats primitives and objects differently.
let companyObj = new String('AgenticQA');
let firstObj = new String('Ganesh');

console.log('typeof companyObj:', typeof companyObj);     // object
console.log(companyObj);                                  // [String: 'Testleaf']

console.log(companyName == companyObj);   // true  (loose == compares the text)
console.log(companyObj == firstObj);      // false (two different objects)
console.log(companyObj === firstObj);     // false (objects are compared by reference)
// Each new String() creates a NEW object in memory,
// so two objects are never equal, even when their text is the same.

// Case 3: a literal equals a String object with == but NOT with ===
let literal = "Testleaf";
let object = new String("Testleaf");
console.log(literal == object);    // true  (loose == compares the text)
console.log(literal === object);   // false (strict === : "string" vs "object")

// Memory: a primitive stores the value itself; an object variable stores a reference
// (memory location) to the object.

console.log('----------------------');

// QA tip: page titles and messages in Playwright are primitive strings.
// Always store them in literals, so that === comparisons work as expected.
let actualTitle = 'Testleaf';
console.log('Title check:', actualTitle === 'Testleaf');  // true

console.log('----------------------');

// ============================================================
// 3. Escape characters
// ============================================================
// A backslash \ starts an escape character:
//   \'  -> single quote      \"  -> double quote
//   \n  -> new line          \t  -> tab space
//   \\  -> one backslash
let testEsc = 'it\'s a \n regression \t testing "double quote"';
console.log(testEsc);
// it's a
//  regression 	 testing "double quote"

console.log('----------------------');

// Example 2: a Windows file path needs double backslashes
let filePath = 'C:\\tests\\login.spec.js';
console.log(filePath);   // C:\tests\login.spec.js

// Example 3: quotes inside a string: use the other quote type, or escape it
console.log("He said 'Pass'");     // He said 'Pass'
console.log('He said "Pass"');     // He said "Pass"
console.log('He said \'Pass\'');   // He said 'Pass'
