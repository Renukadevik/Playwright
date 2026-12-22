// 09_for_loop.js
// Looping statements execute a block of code repeatedly based on a condition.
// A for loop is used when we know the number of iterations in advance.
//
// syntax:
// for (initialization; condition; increment/decrement) {
//     // code to execute
// }
// Order: initialization (once) -> condition -> body -> increment -> condition ... until false.
// Example use: iterate through all the options in a dropdown.

// Example from looping.js
for (let index = 1; index <= 5; index++) {
    console.log('I will practice', index, 'time');
}
// I will practice 1 time
// I will practice 2 time
// I will practice 3 time
// I will practice 4 time
// I will practice 5 time

console.log('----------------------');

// Counting backwards: decrement instead of increment
for (let i = 3; i >= 1; i--) {
    console.log('Countdown:', i);
}
// Countdown: 3
// Countdown: 2
// Countdown: 1

console.log('----------------------');

// Real-time QA example: loop through all options of a dropdown
// (the number of options is known in advance)
let dropdownOptions = ['India', 'USA', 'UK', 'Australia'];
for (let i = 0; i < dropdownOptions.length; i++) {
    console.log('Option', i, ':', dropdownOptions[i]);
}
// Option 0 : India
// Option 1 : USA
// Option 2 : UK
// Option 3 : Australia

// Expected output:
// I will practice 1 time
// I will practice 2 time
// I will practice 3 time
// I will practice 4 time
// I will practice 5 time
// ----------------------
// Countdown: 3
// Countdown: 2
// Countdown: 1
// ----------------------
// Option 0 : India
// Option 1 : USA
// Option 2 : UK
// Option 3 : Australia
