// Week 2 Day 3 — File 3: Using the Built-in Page Fixture
// Run in a Playwright project:
//   npx playwright test 03_page_fixture.spec.js --headed
//
// With the built-in `page` fixture, you do NOT need to write these 3 lines yourself:
//   const browser = await chromium.launch({ channel: 'msedge', headless: false });
//   const context = await browser.newContext();
//   const page = await context.newPage();
//
// Playwright's test runner creates browser, context, and page automatically
// before your test starts — and closes them automatically after your test finishes!

const { test } = require('@playwright/test');

test('learn page fixture with Amazon', async ({ page }) => {
    await page.goto('https://www.amazon.in');
    await page.waitForTimeout(2000);
    console.log('Amazon title:', await page.title());
});

test('learn page fixture with Google', async ({ page }) => {
    await page.goto('https://www.google.com/');
    await page.waitForTimeout(2000);
    console.log('Google title:', await page.title());
});

// Notice the curly braces: async ({ page }) => { ... }
// That is JavaScript object destructuring — pulling `page` out of Playwright's fixtures object.
