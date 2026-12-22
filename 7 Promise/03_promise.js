// 03_promise.js
// Week 2 Day 2: Promise - an object that handles an asynchronous operation and gives a result in the future.
// Source: PW_WD_AUG_26 / Week2Day2 (promise.js, readme.yml)



// Promise is used when a task takes time to finish
let myPromise = new Promise((resolve, reject) => {
    let success = false;   // change to true to see the resolve path

    if (success) {
        resolve('Task completed successfully');   // fulfilled
    } else {
        reject('Task failed');                    // rejected
    }
});

myPromise
    .then((message) => {
        console.log(message);     // runs when the promise is resolved
    })
    .catch((error) => {
        console.log(error);       // runs when the promise is rejected
    });


console.log('----------------------');




// Food delivery example (from readme.yml): change false to true to see the resolve path
let foodAvailable = true;   // change to false to see the reject path

let promise = new Promise((resolve, reject) => {
    if (foodAvailable) {
        resolve('food is ready');
    } else {
        reject('no delivery');
    }
});

promise
    .then(result => console.log(result))   // handles success -> resolve
    .catch(error => console.log(error));   // handles error -> reject
// Note: .then() and .catch() run AFTER all the code in the file has finished,
// so the two results above are printed at the end, in the order the promises were created.
console.log('(then/catch results are printed after this line)');
