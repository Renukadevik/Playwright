// 02_callback_hell.js
// Week 2 Day 2: callback hell - nested callbacks that are hard to read, maintain and debug.
// Source: PW_WD_AUG_26 / Week2Day2 (readme.yml)

function first(cb) {
    console.log('First Function');
    cb();
}

function second(cb) {
    console.log('Second Function');
    cb();
}

function third() {
    console.log('Third Function');
}

// Each step waits for the previous step and is nested one level deeper
first(() => {
    second(() => {
        third();
    });
});

console.log('----------------------');

// QA example: a test flow written as nested callbacks (login -> open cart -> checkout -> logout)
function step(name, next) {
    console.log('Done: ' + name);
    if (next) next();
}

step('Login', () => {
    step('Open cart', () => {
        step('Checkout', () => {
            step('Logout');
        });
    });
});
