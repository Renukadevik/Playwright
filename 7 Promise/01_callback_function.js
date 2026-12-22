// 01_callback_function.js
// Week 2 Day 2: callback function - a function passed to another function and run later by it.
// Source: PW_WD_AUG_26 / Week2Day2 (callback.js, readme.yml)

// Example 1: one function receives TWO callbacks
function greet(name, x, y) {
    console.log('Hello ' + name);
    x();                  // run the first callback
    y('successfully');    // run the second callback and pass a value to it
}

function done(status) {
    console.log('Task is completed ' + status);
}

function saveHistory() {
    console.log('History saved successfully');
}

// saveHistory and done are passed WITHOUT () so greet runs them later
greet('AgenticQA', saveHistory, done);

console.log('----------------------');

// Example 2: login, then take a screenshot (from readme.yml)
function login(username, password, callback) {
    console.log('Logging in as ' + username);
    console.log('Login Successful');
    callback();
}

function takeScreenshot() {
    console.log('Screenshot Captured');
}

login('admin', 'admin123', takeScreenshot);

console.log('----------------------');

// Example 3: an arrow function written directly as the callback
function runTest(testName, onComplete) {
    console.log('Running ' + testName);
    onComplete(testName);
}

runTest('Checkout test', (name) => console.log(name + ' completed'));

// Example 3 explained: same logic with normal named functions
function runTestNormal(testName, onComplete) {
    console.log('Running ' + testName);
    onComplete(testName);
}

function onTestComplete(name) {
    console.log(name + ' completed');
}

runTestNormal('Checkout test', onTestComplete);
