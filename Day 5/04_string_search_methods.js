// 04_string_search_methods.js
// Week 1 Day 5: indexOf, lastIndexOf, includes, startsWith, endsWith.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml and string.js). All are case-sensitive.

let course = 'Playwright';

// indexOf(): position of the FIRST match, or -1 if not found
console.log(course.indexOf('w'));       // 4  (found)
console.log(course.indexOf('Java'));    // -1 (not found)
let company = 'testleaf';
console.log(company.indexOf('t', 2));   // 3  (search starts from index 2)

console.log('----------------------');

// lastIndexOf(): position of the LAST match
console.log(company.lastIndexOf('t'));  // 3
console.log(company.lastIndexOf('e'));  // 5
console.log(company.lastIndexOf('z'));  // -1

console.log('----------------------');

// includes(): true/false if the string contains a value
console.log(course.includes("wright")); // true
console.log(course.includes("Java"));   // false
let apiStatus = "201 Created";          // QA: check an API status text
console.log(apiStatus.includes("201")); // true

console.log('----------------------');

// startsWith() and endsWith()
console.log(course.startsWith("Play"));  // true
console.log(course.endsWith("right"));   // true
let url = "https://leaftaps.com/crmsfa/control/main";   // QA: check a URL
console.log(url.startsWith("https://")); // true
console.log(url.endsWith("/main"));      // true
