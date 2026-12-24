// Week 2 Day 3 — File 2: Launching Browsers Manually (Chromium / Edge & Firefox)
// Run in a Playwright project:
//   npx playwright test 02_launch_browser.spec.js
//
// Make sure @playwright/test is installed: npm init playwright@latest

const { test, chromium, firefox } = require('@playwright/test');

// Test 1: Launch Microsoft Edge (using Chromium engine with channel: 'msedge')
test('launch chromium browser with msedge channel', async () => {
    // Step 1: Launch the browser engine (headless: false opens a visible window)
    const browser = await chromium.launch({
        channel: 'msedge',
        headless: false,
    });

    // Step 2: Create an isolated browser context (like an incognito window)
    const context = await browser.newContext();

    // Step 3: Open a new page (tab) inside that context
    const page = await context.newPage();

    // Step 4: Navigate to the URL and wait 3 seconds so you can see the page
    await page.goto('https://leaftaps.com/opentaps/control/login');
    await page.waitForTimeout(3000);

    // Good practice when launching manually: close the browser when finished
    await browser.close();
});

// Test 2: Launch Firefox manually and print the page title
// `test.only(...)` makes Playwright run ONLY this Firefox test and skip the Edge test above.
// Remove `.only` when you want both tests to run, and always remove `.only` before committing!
test.only('launch firefox browser and print title', async () => {
    const browser1 = await firefox.launch({ headless: false });
    const context1 = await browser1.newContext();
    const page1 = await context1.newPage();

    await page1.goto('https://leaftaps.com/opentaps/control/login');
    await page1.waitForTimeout(3000);

    // page1.title() returns a Promise, so we await it
    const title = await page1.title();
    console.log('Page title:', title);

    await browser1.close();
});

// Command to run this test file:
// npx playwright test 02_launch_browser.spec.js
