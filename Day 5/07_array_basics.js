// 07_array_basics.js
// Week 1 Day 5: array declaration, length, index, indexOf, add/replace by index, includes.
// Source: PW_WD_AUG_26 / Week1Day5 (array.js and readme.yml)

const numarray = [1, 2, 4, 6, 8];
// index starts from 0, length starts from 1

console.log(numarray.length);      // 5
console.log(numarray[0]);          // 1 (first element)
console.log(numarray.at(-1));      // 8 (last element)

// indexOf(): position of a value
console.log(numarray.indexOf(4));  // 2
console.log(numarray.indexOf(1));  // 0
console.log(numarray.indexOf(99)); // -1 (not found)

console.log('----------------------');

// const array: elements can still change
console.log(numarray[5] = 'welcome');   // adding at index 5
console.log(numarray);                  // [ 1, 2, 4, 6, 8, 'welcome' ]
console.log(numarray[2] = true);        // replacing index 2
console.log(numarray);                  // [ 1, 2, true, 6, 8, 'welcome' ]

console.log('----------------------');

// includes()
console.log(numarray.includes(10));     // false
console.log(numarray.includes(6));      // true
console.log(numarray.includes('welcome'));   // true

console.log('----------------------');

// Key features: dynamic size, heterogeneous, zero-based, internally objects, built-in methods
let mixed = [10, 'apple', true, { name: 'John' }];
console.log(mixed);
console.log(typeof mixed);              // object
console.log(Array.isArray(mixed));      // true

// Loop through an array (Day 4 dropdown example)
let dropdownOptions = ['India', 'USA', 'UK'];
for (let i = 0; i < dropdownOptions.length; i++) {
    console.log('Option', i, ':', dropdownOptions[i]);
}
