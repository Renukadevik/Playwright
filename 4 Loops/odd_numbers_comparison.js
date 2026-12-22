// odd_numbers_comparison.js
// Week 1 Day 4 breakout: printOddNumbers, written two ways so students can compare.
// Each version sits in its own { } block, so both can use the same name printOddNumbers.
// (Two plain "function printOddNumbers" declarations in one scope would clash:
//  the second one would replace the first because of hoisting.)

// Version 1: with if condition
{
    function printOddNumbers() {
        for (let n = 1; n <= 25; n++) {
            if (n % 2 !== 0) {          // odd numbers leave a remainder of 1
                console.log(n);
            }
        }
    }
    console.log('Version 1: with if condition');
    printOddNumbers();
}

console.log('----------------------');

// Version 2: without if, stepping by 2
{
    function printOddNumbers() {
        for (let i = 1; i <= 25; i = i + 2) {   // start at 1, jump 2 each time: always odd
            console.log(i);
        }
    }
    console.log('Version 2: without if, stepping by 2');
    printOddNumbers();
}

// Expected output (same numbers for both versions):
// 1 3 5 7 9 11 13 15 17 19 21 23 25  (one per line)
// Version 1 runs the loop 25 times; Version 2 runs it only 13 times.
