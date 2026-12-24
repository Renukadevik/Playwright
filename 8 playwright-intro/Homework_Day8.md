# Week 2 Day 3 Homework: Playwright Basics, Page Fixture & Config File

> **Submit by the next class.** If you get stuck, ask your doubts in the community.

Create each Playwright test in your Playwright project (JavaScript `.spec.js` files) and run it with `npx playwright test <filename>`. For Question 1, run it with `node`. Paste your code and terminal output (or screenshot of the HTML report) when you submit.

---

## 1. Async / Await Warm-Up (Node.js)

- Write an `async` function `runCheckout()` that awaits three Promise-returning helper functions: `openCart()`, `enterAddress()`, and `placeOrder()`.
- Print each step in order, and verify with `instanceof Promise` that calling `runCheckout()` returns a Promise.
- In a comment, explain what happens if you forget `await` before a Playwright command like `page.goto(...)`.

---

## 2. Launch Edge Manually (`hw2_launch_edge.spec.js`)

- Import `test` and `chromium` from `@playwright/test`.
- Write a test that manually launches Microsoft Edge (`channel: 'msedge'`, `headless: false`), creates a `context` and a `page`, opens `https://leaftaps.com/opentaps/control/login`, waits 3 seconds, prints the page title and URL (`await page.url()`), and closes the browser.

---

## 3. Launch Firefox & Practice `test.only` (`hw3_launch_firefox.spec.js`)

- In one `.spec.js` file, write **two** tests:
  1. Launch Chromium (headless: false) and open `https://www.google.com/`.
  2. Launch Firefox (headless: false), open `https://www.amazon.in/`, and print `await page.title()`.
- Add `.only` to the Firefox test and run the file with `npx playwright test hw3_launch_firefox.spec.js`.
- Verify that only the Firefox test runs, then remove `.only` and run again so both tests execute.

---

## 4. Built-In Page Fixture (`hw4_page_fixture.spec.js`)

- Write a test using the `{ page }` fixture (do **not** call `chromium.launch`, `newContext`, or `newPage` manually).
- Navigate to `https://www.amazon.in/`, wait 2 seconds, and print the page title.
- In a comment at the top of the file, write the 3 lines Playwright executes behind the scenes for `{ page }`.
- Bonus question in a comment: What error do you get if you write `async (page)` instead of `async ({ page })`?

---

## 5. Customize `playwright.config.js`

Update your `playwright.config.js` with the following settings and run your Question 4 test:

- `reporter: [['html', { open: 'always' }]]`
- `use: { trace: 'on', video: 'on', screenshot: 'on', headless: false }`
- A `chrome` project using `channel: 'chrome'`, `viewport: null`, and `launchOptions: { args: ['--start-maximized'] }`.

Verify that:
1. Chrome opens maximized.
2. The HTML report opens automatically after the test finishes.
3. Inside the HTML report, you can see the **screenshot**, **video**, and **trace** attached!

---

## 6. Short Concept Check (Answer in Comments or Markdown)

1. Why must `viewport: null` be set when using `args: ['--start-maximized']`?
2. What is the difference between `trace: 'on'` and `trace: 'retain-on-failure'`? Which one would you pick for a large CI suite?
3. If `playwright.config.js` has `headless: false`, but you run `npx playwright test --headless`, which setting wins and why?

---

**Happy coding!** Agentic QA · [agenticqa.io](https://agenticqa.io)
