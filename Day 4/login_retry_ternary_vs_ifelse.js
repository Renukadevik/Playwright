// login_retry_ternary_vs_ifelse.js
// Week 1 Day 4: the same do...while login retry, written two ways.
// Version 1 decides the message with the ternary operator (condition ? a : b).
// Version 2 makes the same decision with a plain if-else block.
// Both use the same data and the same loop: the body runs first, then the condition is checked.

// ================= Version 1 (ternary) =================
console.log('Version 1 (ternary)');
let enteredPin = ['wrong1', '123'];   // what the user types on each attempt
let correctPin = '123';
let attempts = 0;
let isValid = false;
do {
    isValid = enteredPin[attempts] === correctPin;
    attempts++;
    console.log('Login attempt', attempts, ':', isValid ? 'success' : 'invalid credentials, try again');
} while (!isValid);

console.log('----------------------');

// ================= Version 2 (if-else) =================
console.log('Version 2 (if-else)');
let enteredPin2 = ['wrong1', '123'];  // same data as Version 1
let correctPin2 = '123';
let attempts2 = 0;
let isValid2 = false;
do {
    isValid2 = enteredPin2[attempts2] === correctPin2;
    attempts2++;
    if (isValid2) {
        console.log('Login attempt', attempts2, ':', 'success');
    } else {
        console.log('Login attempt', attempts2, ':', 'invalid credentials, try again');
    }
} while (!isValid2);

// Expected output (identical for both versions):
// Login attempt 1 : invalid credentials, try again
// Login attempt 2 : success
