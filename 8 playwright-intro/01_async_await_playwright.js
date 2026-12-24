// Week 2 Day 3 — File 1: Async/Await in Playwright (Runnable with Node.js)
// Run: node 01_async_await_playwright.js
//
// In Playwright, almost every browser action returns a Promise:
//   await page.goto("https://www.google.com");
//   await page.locator("username").fill("demomanager");
//   await page.click("text=Gmail");
//
// Below we simulate those Playwright actions with Promises so you can run
// this file right away using `node` and watch `await` pause step by step.

function simulateGoto(url) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Navigated to ${url}`);
        }, 400);
    });
}

function simulateFill(selector, value) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Filled "${selector}" with "${value}"`);
        }, 300);
    });
}

function simulateClick(selector) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Clicked "${selector}"`);
        }, 300);
    });
}

// `async` defines a function that ALWAYS returns a Promise.
// `await` pauses inside the async function until each Promise resolves.
async function runLoginFlow() {
    console.log("1. Starting login flow...");

    const step1 = await simulateGoto("https://leaftaps.com/opentaps/control/login");
    console.log("2.", step1);

    const step2 = await simulateFill("#username", "demomanager");
    console.log("3.", step2);

    const step3 = await simulateClick("text=Login");
    console.log("4.", step3);

    return "Login flow completed!";
}

// Calling an async function returns a Promise
const resultPromise = runLoginFlow();
console.log("Return value is a Promise:", resultPromise instanceof Promise);

resultPromise
    .then((finalMessage) => console.log("5.", finalMessage))
    .catch((err) => console.log("Error:", err));

/*
Real Playwright equivalent inside a test:

async function loginData(page) {
    await page.goto("https://www.google.com");
    await page.click("text=Gmail");
}

// Or filling a login form:
async function fillLogin(page) {
    await page.goto("https://leaftaps.com/opentaps/control/login");
    await page.locator("#username").fill("demomanager");
}
*/
