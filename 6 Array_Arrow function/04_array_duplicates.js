// 04_array_duplicates.js
// Week 2 Day 1 breakout: print only the duplicate elements.
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml, classroom activity)

let arr = [1, 2, 3, 2, 4, 5, 1, 4, 9, 7];
let duplicates = [];

for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        // same value found later, and not already recorded
        if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
            duplicates.push(arr[i]);
        }
    }
}

console.log('Duplicates:', duplicates);   // [ 1, 2, 4 ]
