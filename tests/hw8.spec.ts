// 1. Async / Await Warm-Up (Node.js)
import {test, chromium, firefox} from '@playwright/test'

test('async/await warm-up', async () => {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      resolve('Hello, World!')
    }, 1000)
  })
  const result = await promise
  console.log(result)
})

//2. Launch Edge Manually 
test('launch Edge manually', async () => {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto('https://monkeypen.com/')
  await browser.close()
})

// 3. Launch Firefox & Practice `test.only`
/* test.only('launch Firefox & practice test.only', async () => {
  const browser = await firefox.launch()
  const context = await browser.newContext()
  const page = await context.newPage()
  await page.goto('https://monkeypen.com/')
  await browser.close()
}) */

//4. Built-In Page Fixture
test('built-in page fixture', async ({ page }) => {
    await page.goto('https://monkeypen.com/')
})