// 01_array_add_remove_search.js
// Week 2 Day 1: add/remove methods and search methods.
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml, arrayMethods.js)

let browsers = ['chrome', 'firefox'];

// push(): add one or more elements at the END, returns the new length
console.log('push returns:', browsers.push('webkit', 'edge'));   // 4
console.log(browsers);

// pop(): remove ONE element at the END, returns the removed element
console.log('pop returns:', browsers.pop());   // edge
console.log(browsers);

// unshift(): add one or more elements at the START
browsers.unshift('safari');
console.log(browsers);   // [ 'safari', 'chrome', 'firefox', 'webkit' ]

// shift(): remove ONE element at the START
browsers.shift();
console.log(browsers);   // [ 'chrome', 'firefox', 'webkit' ]

console.log('----------------------');

// includes(): true if the value exists
console.log('includes firefox:', browsers.includes('firefox'));   // true
console.log('includes opera:', browsers.includes('opera'));       // false

// indexOf() / lastIndexOf(): first / last position, or -1 if not found
let results = ['pass', 'fail', 'pass', 'skip', 'pass'];
console.log('indexOf pass:', results.indexOf('pass'));           // 0
console.log('lastIndexOf pass:', results.lastIndexOf('pass'));   // 4
console.log('indexOf blocked:', results.indexOf('blocked'));     // -1
