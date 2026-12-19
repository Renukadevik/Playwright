// 10_array_duplicates.js
// Week 1 Day 5 breakout: print only the duplicate elements.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml, classroom activity)

// Way 1: indexOf with a start position
let arr = [1, 2, 3, 2, 4, 5, 1, 4, 9, 7];
let duplicates = [];
for (let i = 0; i < arr.length; i++) {
    let foundAgain = arr.indexOf(arr[i], i + 1) !== -1;
    if (foundAgain && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
    }
}
console.log('Duplicates:', duplicates);   // [ 1, 2, 4 ]

console.log('----------------------');

// Way 2: nested loops
let duplicates2 = [];
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j] && !duplicates2.includes(arr[i])) {
            duplicates2.push(arr[i]);
        }
    }
}
console.log('Duplicates (nested loop):', duplicates2);   // [ 1, 2, 4 ]
