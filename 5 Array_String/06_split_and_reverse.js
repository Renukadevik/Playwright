// 06_split_and_reverse.js
// Week 1 Day 5: split(), reverse "Testleaf", reverse the words of a sentence.
// Source: PW_WD_AUG_26 / Week1Day5 (readme.yml)

// split(): cuts a string into pieces and returns an ARRAY
let sentence = "I love Playwright";
console.log(sentence.split(" "));    // [ 'I', 'love', 'Playwright' ]
console.log("Testleaf".split(""));   // every character as an element
console.log("TC01,Login,Pass".split(",")[1]);   // Login (CSV data)

console.log('----------------------');

// Reverse "Testleaf" - version 1: for loop
let str = "Testleaf";
let rev = "";
for (let i = str.length - 1; i >= 0; i--) {
    rev = rev + str[i];
}
console.log(rev);   // faeltseT

// Reverse "Testleaf" - version 2: split, reverse, join
let rev2 = str.split("").reverse().join("");
console.log(rev2);  // faeltseT
console.log(str);   // Testleaf (original unchanged)

console.log('----------------------');

// Reverse the WORDS of a sentence
let reversedWords = sentence.split(" ").reverse().join(" ");
console.log(reversedWords);                  // Playwright love I

// Palindrome check
let word = "madam";
console.log(word === word.split("").reverse().join(""));   // true
