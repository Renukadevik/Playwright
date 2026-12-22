// TEACHING NOTE: How a Promise works (same hidden flow inside Playwright's await)
// 1. new Promise((resolve, reject) => { ... }) creates the promise
// 2. If the task succeeds, call resolve(value) -> promise is FULFILLED
// 3. If the task fails, call reject(error) -> promise is REJECTED
// 4. .then(callback) runs when resolved; .catch(callback) runs when rejected
// 5. In Playwright, every action like await page.click() returns a promise.
//    await pauses until that promise resolves or rejects.

// Promise is used when a task takes time to finish
let myPromise = new Promise((resolve, reject) => {
    let success = true;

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
