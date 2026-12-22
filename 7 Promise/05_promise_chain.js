// 05_promise_chain.js
// Week 2 Day 2: avoiding callback hell - rewrite nested callbacks as a flat promise chain.
// Source: PW_WD_AUG_26 / Week2Day2 (readme.yml: "To avoid the callback -> callback hell -> Promise was introduced.")

// Each step returns a Promise
function stepPromise(name) {
    return new Promise((resolve) => {
        console.log('Done: ' + name);
        resolve(name);
    });
}

// Promise chain: flat, read top to bottom (compare with 02_callback_hell.js)
stepPromise('Login')
    .then(() => stepPromise('Open cart'))
    .then(() => stepPromise('Checkout'))
    .then(() => stepPromise('Logout'))
    .then(() => console.log('Test flow finished'))
    .catch((error) => console.log(error));   // catches a failure in ANY step above

console.log('(chain steps after Login are printed after this line)');
