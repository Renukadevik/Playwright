// while_loop_spinner_example.js
// Week 1 Day 4: Avoiding an infinite while loop when waiting for a spinner to disappear.
//
// This file runs with plain Node.js (no Playwright install needed).
// A small fake "page" and "locator" below copy the behaviour of Playwright's
// locator.isVisible(), locator.waitFor() and page.waitForTimeout(),
// so students can run it and see both approaches work.
// In a real Playwright test, use `page.locator('.spinner')` instead of the fake.

// ---------- Fake Playwright objects (simulation only) ----------
function createFakePage(spinnerHidesAfterMs) {
  const start = Date.now();
  const spinnerVisible = () =>
    spinnerHidesAfterMs === null || Date.now() - start < spinnerHidesAfterMs;

  return {
    waitForTimeout: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    locator: () => ({
      isVisible: async () => spinnerVisible(),
      waitFor: async ({ state, timeout }) => {
        const deadline = Date.now() + timeout;
        while (Date.now() < deadline) {
          if (state === 'hidden' && !spinnerVisible()) return;
          await new Promise((r) => setTimeout(r, 100)); // Playwright polls for you
        }
        throw new Error(`locator.waitFor: Timeout ${timeout}ms exceeded waiting for spinner to be ${state}`);
      },
    }),
  };
}

// ---------- APPROACH 1: while loop with a max-attempt counter ----------
// The counter is the loop's exit door: after 20 checks we stop and throw.
async function waitWithMaxAttempts(page) {
  const spinner = page.locator('.spinner');
  let attempts = 0;
  const maxAttempts = 20; // 20 checks x 500 ms = about 10 seconds max

  while (await spinner.isVisible()) {
    attempts++;
    if (attempts > maxAttempts) {
      throw new Error(`Spinner still visible after ${maxAttempts} checks`);
    }
    await page.waitForTimeout(500); // pause between checks
  }
  console.log(`Approach 1: spinner gone after ${attempts} check(s)`);
}

// ---------- APPROACH 2: Playwright's built-in waitFor ----------
// One line. Playwright polls for us and fails cleanly when the timeout runs out.
async function waitWithBuiltInWaitFor(page) {
  await page.locator('.spinner').waitFor({ state: 'hidden', timeout: 30000 });
  console.log('Approach 2: spinner hidden (waitFor resolved)');
}

// ---------- Run the demo ----------
(async () => {
  console.log('--- Scenario A: spinner disappears after 2 seconds ---');
  await waitWithMaxAttempts(createFakePage(2000));
  await waitWithBuiltInWaitFor(createFakePage(2000));

  console.log('\n--- Scenario B: spinner never disappears (approach 1 only, ~10 s) ---');
  try {
    await waitWithMaxAttempts(createFakePage(null));
  } catch (err) {
    console.log('Approach 1 error caught:', err.message);
  }
  console.log('\nNo infinite loop: both approaches always finish.');
})();
