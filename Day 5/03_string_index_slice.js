// 03_string_index_slice.js
// Week 1 Day 5: length, index, charAt, slice (with negative indexes) and substring.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml, string.js and stringMethod.js)

// ============================================================
// 1. length and index positions
// ============================================================
//    Letter          P  l  a  y  w  r  i  g  h  t
//    Length          1  2  3  4  5  6  7  8  9 10
//    Index           0  1  2  3  4  5  6  7  8  9
//    Negative index -10 -9 -8 -7 -6 -5 -4 -3 -2 -1
// Index starts at 0. length starts counting at 1. Last index = length - 1.

let course = 'Playwright';
console.log(`The length of the string is ${course.length}`);   // 10

// ============================================================
// 2. charAt() and [] : reading one character
// ============================================================
// Example 1: a middle character
console.log(`The charAt of 3 of the string is ${course.charAt(3)}`);   // y
// Example 2: the first and the last character
console.log(course.charAt(0));              // P
console.log(course.charAt(course.length - 1));   // t (last character)
console.log(course[0]);                     // P (square brackets do the same)

// Example 3: an index past the end
console.log('charAt(20):', JSON.stringify(course.charAt(20)));   // ""
console.log(course[20]);                    // undefined

// Negative index with [] and charAt() does NOT work
console.log(course[-1]);            // undefined
console.log('charAt(-1):', JSON.stringify(course.charAt(-1)));   // ""
// at() DOES accept a negative index (it counts from the end)
console.log(course.at(-1));         // t
console.log(course.at(-2));         // h

console.log('----------------------');

// ============================================================
// 3. slice() : extracts a part of the string. The end index is NOT included.
// ============================================================
let text = 'Play wright';           // same string as stringMethod.js (length 11, with a space)
console.log(text.length);           // 11

// Example 1: positive range
console.log(text.slice(2, 5));      // ay    (index 2, 3, 4)
// Example 2: negative end index
console.log(text.slice(4, -2));     //  wrig (from index 4 up to 2 chars before the end)
// Example 3: start > end
console.log(JSON.stringify(text.slice(5, 2)));   // "" (start > end gives an empty string)
// Example 4: one argument = from that index to the end
console.log(text.slice(5));         // wright

console.log('----------------------');

// ============================================================
// 4. Why negative indexes are useful: take characters from the END
// ============================================================
// Example 1: file extension
let filename = "document.pdf";
console.log(filename.slice(-3));    // pdf   (no need to calculate length - 3)
console.log(filename.slice(filename.length - 3, filename.length));   // pdf (same, longer way)

// Example 2: masking sensitive data
let card = "1234 5678 9876 5432";
let masked = "XXXX XXXX XXXX " + card.slice(-4);
console.log(masked);                // XXXX XXXX XXXX 5432

// Example 3: last part of a log id
let logId = "LOG_2025_12_02_ABCDEFG";
console.log(logId.slice(-7));       // ABCDEFG

console.log('----------------------');

// ============================================================
// 5. substring() and how it differs from slice()
// ============================================================
// Example 1: positive range (same as slice)
console.log(text.substring(2, 5));    // ay
// Example 2: start > end
console.log(text.substring(5, 2));    // ay    (start > end: substring SWAPS them)
// Example 3: negative index
console.log(text.substring(5, -2));   // Play  (negative is treated as 0, so (5, 0) -> (0, 5))

//  Feature           slice()                  substring()
//  End index         not included             not included
//  start > end       returns ""               swaps the values
//  Negative index    counts from the end      treated as 0
// substring() came first in JavaScript; slice() was added later with negative indexes.
