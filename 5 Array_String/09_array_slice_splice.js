// 09_array_slice_splice.js
// Week 1 Day 5: slice() copies a portion (original unchanged); splice() adds, removes or replaces (original changes).
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml)
// array.splice(startIndex, deleteCount, item1, item2, ...)

let pages = ['login', 'home', 'leads', 'accounts', 'logout'];

// slice(start, end): end is NOT included
console.log(pages.slice(1, 3));    // [ 'home', 'leads' ]
console.log(pages.slice(2));       // from index 2 to the end
console.log(pages.slice(-2));      // last 2 elements
console.log('original:', pages);   // unchanged

console.log('----------------------');

// splice(): remove
let list1 = ['login', 'home', 'leads', 'accounts', 'logout'];
console.log('removed:', list1.splice(2, 1));   // [ 'leads' ]
console.log(list1);

// splice(): replace (remove 1, add 1)
let list2 = ['login', 'home', 'leads', 'accounts', 'logout'];
list2.splice(2, 1, 'contacts');
console.log(list2);

// splice(): add without removing (deleteCount 0)
let list3 = ['login', 'home', 'leads', 'accounts', 'logout'];
list3.splice(1, 0, 'dashboard', 'reports');
console.log(list3);
