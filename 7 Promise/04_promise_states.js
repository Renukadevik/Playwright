// 04_promise_states.js
// Week 2 Day 2: the three Promise states - pending, fulfilled, rejected.
// Source: PW_WD_AUG_26 / Week2Day2 (readme.yml)

// A promise that finishes later: setTimeout makes the task take 1 second
let orderPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('Order placed');
    }, 1000);
});

console.log('Right after creating:', orderPromise);   // Promise { <pending> }

orderPromise.then((message) => {
    console.log('Then received:', message);
    console.log('After resolve:', orderPromise);      // Promise { 'Order placed' }  -> fulfilled
});

// A rejected promise
let paymentPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('Payment failed');
    }, 500);
});

paymentPromise
    .then((message) => console.log('Then received:', message))
    .catch((error) => {
        console.log('Catch received:', error);
        console.log('After reject:', paymentPromise);  // Promise { <rejected> 'Payment failed' }
    });

console.log('Last line of the file (runs BEFORE the timers finish)');
