// 10_while_loop.js
// A while loop is used when the number of iterations is unknown,
// and execution continues as long as the given condition is true.
//
// syntax:
// while (condition) {
//     // code to execute
// }
// The condition is checked BEFORE every run. If it is false at the start, the body never runs.

// Example from looping.js: while loop when we don't know the count
let i = 1;
while (i <= 5) {
    console.log('The value of i is', i);
    i++;   // without this line the loop would never end (infinite loop)
}
// The value of i is 1
// The value of i is 2
// The value of i is 3
// The value of i is 4
// The value of i is 5

console.log('----------------------');

// Example from looping.js: keep waiting until the page is loaded
let pageLoaded = false;
while (!pageLoaded) {
    console.log('waiting for page ..');
    pageLoaded = true;
}
console.log('page loaded');
// waiting for page ..
// page loaded

console.log('----------------------');

// Real-time QA example (idea from the readme's Playwright pagination loop):
// keep clicking "Next" while there is a next page. The number of pages is unknown.
//   while (hasNextPage) {
//       await page.locator('.navgbutton').click()
//       hasNextPage = await page.locator('.navgbutton').isEnabled()   // verification
//   }
// Simulated here with plain JavaScript so it runs with node:
let totalPages = 3;
let currentPage = 1;
let hasNextPage = true;
while (hasNextPage) {
    console.log('Checking page', currentPage);
    currentPage++;
    hasNextPage = currentPage < totalPages;   // like isEnabled() on the Next button
}
console.log('No more pages');
// Checking page 1
// Checking page 2
// No more pages

// Expected output:
// The value of i is 1
// The value of i is 2
// The value of i is 3
// The value of i is 4
// The value of i is 5
// ----------------------
// waiting for page ..
// page loaded
// ----------------------
// Checking page 1
// Checking page 2
// No more pages
