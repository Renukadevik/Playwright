// 03_array_slice_splice.js
// Week 2 Day 1: slice() extracts a copy; splice() adds, removes or replaces in place.
// Source: PW_WD_AUG_26 / Week2Day1 (arrayMethods.js)
// array.splice(startIndex, deleteCount, item1, item2, ...)

let arr = ['Playwright', 45, 1, 2, 4, true, 'welcome', 'Hello'];

// slice(start, end): end is NOT included; original unchanged
console.log(arr.slice(4));      // [ 4, true, 'welcome', 'Hello' ]
console.log(arr.slice(4, 7));   // [ 4, true, 'welcome' ]
console.log('original:', arr);

console.log('----------------------');

// splice(): replace 2 elements from index 1
arr.splice(1, 2, 'undefined', 'good');
console.log(arr);

// splice(): remove 1 element at index 2
arr.splice(2, 1);
console.log(arr);

// splice(): remove 1 and add several
arr.splice(1, 1, 'welcome', 87, 'Hello', false);
console.log(arr);

// splice(): negative index counts from the end (-1 = last element)
arr.splice(-1, 1);
console.log(arr);
