// 11_do_while_loop.js
// do...while is a loop that executes the code block AT LEAST ONCE and then checks the condition.
//
// syntax:
// do {
//     // code to execute
// } while (condition);     <- note the semicolon
//
// Example use (readme): user login, ATM PIN.
// Retry the login until valid credentials are entered; the login screen is shown at least once.

// 1. The body runs once even when the condition is false from the start
let attempts = 0;
do {
    attempts++;
    console.log('do...while ran, attempt', attempts);
} while (attempts < 0);
// do...while ran, attempt 1

let tries = 0;
while (tries < 0) {
    console.log('while ran');   // never printed: while checks first
}

console.log('----------------------');

// 2. Real-time example: login retry (simulated credentials)
// do {
//     // Ask the user to enter username and password
//     // Validate the entered credentials
// } while (credentials are invalid);
let enteredPasswords = ['wrong1', 'wrong2', 'Test@123'];   // what the user types each time
let correctPassword = 'Test@123';
let attempt = 0;
let isValid = false;
do {
    let password = enteredPasswords[attempt];
    attempt++;
    isValid = password === correctPassword;
    console.log('Login attempt', attempt, ':', isValid ? 'success' : 'invalid credentials, try again');
} while (!isValid);
// Login attempt 1 : invalid credentials, try again
// Login attempt 2 : invalid credentials, try again
// Login attempt 3 : success

console.log('----------------------');

// 3. Real-time example: ATM PIN, maximum 3 tries
let pins = ['1111', '2222', '3333'];
let correctPin = '1234';
let pinTry = 0;
let pinOk = false;
do {
    pinOk = pins[pinTry] === correctPin;
    pinTry++;
    console.log('PIN try', pinTry, pinOk ? ': correct' : ': wrong');
} while (!pinOk && pinTry < 3);
console.log(pinOk ? 'Access granted' : 'Card blocked after 3 tries');
// PIN try 1 : wrong
// PIN try 2 : wrong
// PIN try 3 : wrong
// Card blocked after 3 tries

// Expected output:
// do...while ran, attempt 1
// ----------------------
// Login attempt 1 : invalid credentials, try again
// Login attempt 2 : invalid credentials, try again
// Login attempt 3 : success
// ----------------------
// PIN try 1 : wrong
// PIN try 2 : wrong
// PIN try 3 : wrong
// Card blocked after 3 tries
