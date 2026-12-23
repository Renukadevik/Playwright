// 08_callback_function.js
// Week 2 Day 1: callback function - a function passed to another function and run later by it.
// Source: PW_WD_AUG_26 / Week2Day1 (readme.yml)

function login(username, password, callback) {
    console.log('Logging in as', username);
    console.log('Login Successful');
    callback();   // run the function that was passed in
}

function takeScreenshot() {
    console.log('Screenshot Captured');
}

// takeScreenshot is passed WITHOUT () so it runs later, inside login
login('admin', 'admin123', takeScreenshot);

console.log('----------------------');

// Arrow functions are often used as callbacks
function runTest(testName, onComplete) {
    console.log('Running', testName);
    onComplete(testName); // onComplete returns the value of the function that was passed in, which is the arrow function below
}

runTest('Checkout test', (name) => console.log(name + ' completed'));
