// 02_array_join_sort_concat.js
// Week 2 Day 1: join, toString, reverse, sort, concat, Array.isArray.
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml)

let langs = ['Java', 'Script'];

// join(): array -> string with a separator and make it as a single string
console.log(langs.join());    // Java,Script  (default separator is a comma)
console.log(langs.join('-'));    // Java-Script
console.log(langs.join(' '));    // Java Script

// toString(): array -> string separated by commas , 
// what is the use of toString() when join() is available?  It is a legacy method, 
// but still works.
console.log(langs.toString());   // Java,Script
console.log([1, 2, 3].toString());   // 1,2,3

console.log('----------------------');

// reverse(): reverses IN PLACE (the original array changes)
let nums = [1, 2, 3];
nums.reverse();
console.log('reversed:', nums);   // [ 3, 2, 1 ]

console.log('----------------------');

// sort(): sorts IN PLACE, compares values as STRINGS by default
// sorting means arranging in ascending order (A-Z, 0-9)
let names = ['firefox', 'chrome', 'webkit'];
console.log('sorted names:', names.sort());   // [ 'chrome', 'firefox', 'webkit' ]

let prices = [10, 5, 40, 25];
// default sort() compares values as strings, so 40 comes before 5
// To sort numbers correctly, we need to provide a compare function.
console.log('default sort:', [...prices].sort());        // [ 10, 25, 40, 5 ]  (wrong for numbers!)

console.log('number sort:', [...prices].sort((a, b) => a - b));   // [ 5, 10, 25, 40 ]
console.log('descending:', [...prices].sort((a, b) => b - a));    // [ 40, 25, 10, 5 ]

console.log('----------------------');

// concat(): merge arrays, returns a NEW array
let a = [1, 2];
let b = [3, 4];
console.log(a.concat(b));   // [ 1, 2, 3, 4 ]
console.log('a unchanged:', a);

// Array.isArray(): check if a value is an array
console.log(Array.isArray(a));         // true
console.log(Array.isArray('hello'));   // false
console.log(typeof a);                 // object (typeof cannot tell arrays apart)
