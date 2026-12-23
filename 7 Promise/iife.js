// Example 1: A Basic IIFE and an IIFE with Arguments
(function () {
    console.log('IIFE runs immediately');
})();

(function (student) {
console.log(`Welcome, ${student}!`);
})("Asha");

//Example 2: Arrow IIFE and Private Variables
(() => {
console.log("Arrow IIFE");
})();

(function () {
let course = "Playwright";
console.log(course);
})();

//Example 3: Returning a Value, and a Quick Summary
const result = (function (a, b) {
return a + b;
})(4, 6);
console.log(result);