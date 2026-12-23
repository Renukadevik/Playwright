// 1. Add and Remove: Predict the Output

let pages = ["login", "home"];
console.log(pages.push("leads"));   // 1) 3
pages.unshift("start");
console.log(pages);                 // 2) [ 'start', 'login', 'home', 'leads' ]
console.log(pages.pop());           // 3) leads
pages.shift();
console.log(pages);                 // 4) [ 'login', 'home' ]

//2. Search Methods
let results = ["pass", "fail", "pass", "skip", "fail"];
console.log(results.indexOf("pass"));     // 1) 0
console.log(results.lastIndexOf("pass"));  // 2) 2
console.log(results.includes("fail"));    // 3) true
console.log(results.includes("success"));    // 4) false

//3. join, reverse and sort
let browsers = ["webkit", "chrome", "firefox"];
let prices = [100, 25, 9, 40];
console.log(browsers.join(" | "));  // 1) webkit | chrome | firefox
console.log(prices.join(" | "));   // 2) 100 | 25 | 9 | 40

console.log(browsers.reverse());    // 3) [ 'firefox', 'chrome', 'webkit' ]
console.log(prices.reverse());      // 4) [ 40, 9, 25, 100 ]

console.log(browsers.sort());       // 5) [ 'chrome', 'firefox', 'webkit' ]
console.log(prices.sort((a, b) => a - b)); // 6) [ 9, 25, 40, 100 ]

//4. concat and Array.isArray
let arr1 = [1,2];
let arr2 = [3,4];
let arr3 = arr1.concat(arr2);
console.log(arr3);                 // 1) [ 1, 2, 3, 4 ]
console.log(Array.isArray(arr3));  // 2) true Array.isArray() is a method that checks if the value passed to it is an array or not. It returns true if the value is an array, and false otherwise.

//5. Named Function: Parameters, Arguments and return
function area(length, width) {
    return length * width;
}
let area1 = area(5, 3);
console.log(area1);                // 1) 15

//6. Function Expression and Arrow Function
let even = function(num) {
    return num % 2 === 0;
};
console.log(even(4));              // 1) true

// Arrow Function
let isEven = (num) => num % 2 === 0;
console.log(isEven(7));            // 2) false

//7. Optional Bonus: Callback and process.argv
function logout(callback) {
    console.log("Logged out");
    browser();
}
function browser() {
    console.log("Browser closed");
}
logout(() => console.log("Callback function executed"));  // 1) Logged out, Browser closed, Callback function executed