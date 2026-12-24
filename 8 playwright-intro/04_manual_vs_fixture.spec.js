// Week 2 Day 3 — File 4: Manual Browser Launch vs Page Fixture (Side-by-Side)
// Run in a Playwright project:
//   npx playwright test 04_manual_vs_fixture.spec.js --headed

const { test, chromium } = require('@playwright/test');

// Approach A: Manual setup (what Playwright does internally behind the scenes)
test('Approach A: manual browser, context, and page', async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.google.com/');
    console.log('Manual setup title:', await page.title());

    await browser.close();
});

// Approach B: Built-in page fixture (recommended for most tests)
test('Approach B: built-in page fixture', async ({ page }) => {
    await page.goto('https://www.google.com/');
    console.log('Page fixture title:', await page.title());
    // No browser.close() needed — Playwright cleans up automatically!
});

// When DO you need manual contexts?
// Example: Testing two different users logged in at the same time (isolated cookies).
test('Bonus: two isolated contexts in one test', async ({ browser }) => {
    const adminContext = await browser.newContext();
    const customerContext = await browser.newContext();

    const adminPage = await adminContext.newPage();
    const customerPage = await customerContext.newPage();

    await adminPage.goto('https://www.google.com/');
    await customerPage.goto('https://www.amazon.in/');

    console.log('Admin tab:', await adminPage.title());
    console.log('Customer tab:', await customerPage.title());

    await adminContext.close();
    await customerContext.close();
});
