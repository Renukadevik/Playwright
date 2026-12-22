// 05_string_transform_methods.js
// Week 1 Day 5: toUpperCase, toLowerCase, trim/trimStart/trimEnd, replace, replaceAll.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml).
// Strings never change: these methods RETURN a new string.

// toUpperCase() / toLowerCase()
let toolName = "PlayWright";
console.log(toolName.toLowerCase());   // playwright
console.log(toolName.toUpperCase());   // PLAYWRIGHT
let actual = "LOGIN SUCCESSFUL";       // QA: case-insensitive comparison
console.log(actual === "Login Successful");                              // false
console.log(actual.toLowerCase() === "Login Successful".toLowerCase());  // true

console.log('----------------------');

// trim(), trimStart(), trimEnd()
let userInput = "   shiva   ";
console.log(JSON.stringify(userInput.trim()));       // "shiva"
console.log(JSON.stringify(userInput.trimStart()));  // "shiva   "
console.log(JSON.stringify(userInput.trimEnd()));    // "   shiva"
let pageText = "  Welcome, Admin  ";   // QA: text read from a page
console.log(pageText.trim() === "Welcome, Admin");    // true

console.log('----------------------');

// replace() changes the FIRST match; replaceAll() changes ALL matches
let text = "Playwright is good";
console.log(text.replace("good", "powerful"));   // Playwright is powerful
let str = "test test test";
console.log(str.replace("test", "run"));         // run test test
console.log(str.replaceAll("test", "run"));      // run run run
let priceText = "Rs. 1,299";           // QA: clean a price before comparing
console.log(Number(priceText.replace("Rs. ", "").replace(",", "")));   // 1299
