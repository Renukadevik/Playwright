// 12_printOddNumbers.js
// Classroom Activity (Breakout):
// Write a JavaScript function named printOddNumbers that prints odd numbers between 1 and 25.
//
// Idea: a number is odd when dividing it by 2 leaves a remainder of 1 (n % 2 !== 0).
// We know the range (1 to 25) in advance, so a for loop fits well.

function printOddNumbers() {
    for (let n = 1; n <= 25; n++) {
        if (n % 2 !== 0) {          // remainder is not 0 -> odd
            console.log(n);
        }
    }
}

printOddNumbers();   // the function runs only when it is called

// Another way: step by 2, starting from 1
// for (let n = 1; n <= 25; n += 2) { console.log(n); }

// Expected output:
// 1
// 3
// 5
// 7
// 9
// 11
// 13
// 15
// 17
// 19
// 21
// 23
// 25
