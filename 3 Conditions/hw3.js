//1. Hoisting: Predict the Output
console.log(a);   // 1) undifined
var a = 10;

//console.log(b);   // 2) ReferenceError: Cannot access 'b' before initialization
//let b = 20;

greet();          // 3) Hello from a hoisted function
function greet() {
    console.log("Hello from a hoisted function");
}

//2. Scope: Global, Function and Block
let company = "AgenticQA";          // global

function testScope() {
    var tool = "Playwright";        // function scope
    if (true) {
        var leaked = "var ignores blocks";
        let blockOnly = "let stays in the block";
    }
    console.log(company);   // a) AgenticQA
    console.log(leaked);    // b) var ignores blocks
    //console.log(blockOnly); // c) ReferenceError: blockOnly is not defined
}
testScope();
//console.log(tool);          // d) ReferenceError: tool is not defined

//3. if...else and Boundary Values ** 18 and above can vote**
let age = 19;
if (age >= 18) {
    console.log("You are eligible to vote");
} else {
    console.log("You are not eligible to vote");
}

//4. else if: Grade Calculator
function getGrade(marks) {
if (marks >= 90) {
    console.log("Grade: A");
} else if (marks >= 80) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}
}
getGrade(85);  // Grade: B

//5. Nested if: ATM Withdrawal
let balance = 1000;
function withdraw(amount) {
    if (amount > 0) {
        if (amount <= balance) {
            balance -= amount;
            console.log(`Withdrawal successful. Remaining balance: ${balance}`);
        } else {
            console.log("Insufficient funds");
        }
    } else {
        console.log("Invalid withdrawal amount");
    }
} 

//6. switch: Browser Selector
function getBrowserEngine(browser) {
    switch (browser) {
        case "chrome":
            console.log("Chromium");
            break;
        case "firefox":
            console.log("Gecko");
            break;
        case "safari":
            console.log("WebKit");
            break;
        default:
            console.log("Unsupported browser");
    }
}
getBrowserEngine("chrome");  // Chromium
getBrowserEngine("firefox");  // Gecko
getBrowserEngine("safari");  // WebKit
getBrowserEngine("edge");  // Unsupported browser

//7. Optional Bonus: Symbol
const mySymbol = Symbol("description");
console.log(mySymbol);  // Symbol(description)