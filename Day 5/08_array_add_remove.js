// 08_array_add_remove.js
// Week 1 Day 5: push, pop, unshift, shift. All four CHANGE the original array.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml)

let browsers = ['chrome', 'firefox'];
console.log('start:', browsers);

// push(): add at the END, returns the new length
console.log(browsers.push('webkit'));   // 3
browsers.push('edge', 'opera');         // more than one at a time
console.log(browsers);

// pop(): remove ONE from the END, returns the removed element
console.log(browsers.pop());            // opera
console.log(browsers);

console.log('----------------------');

// unshift(): add at the BEGINNING, returns the new length
console.log(browsers.unshift('safari')); // 5
browsers.unshift('brave', 'vivaldi');
console.log(browsers);

// shift(): remove ONE from the START, returns the removed element
console.log(browsers.shift());          // brave
console.log(browsers);

console.log('----------------------');

// QA: take the next test user from the front of a queue
let testUsers = ['user1', 'user2', 'user3'];
console.log('Testing with:', testUsers.shift());   // user1
console.log('Remaining:', testUsers);
