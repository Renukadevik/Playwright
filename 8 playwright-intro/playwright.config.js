// Week 2 Day 3 — File 5: Playwright Configuration File (playwright.config.js)
// This file controls how Playwright runs ALL tests in your project:
//   - where tests live (testDir)
//   - how long each test can run (timeout)
//   - which report to open (reporter)
//   - debugging artifacts & browser mode (use: trace, video, screenshot, headless)
//   - which browsers / viewports to run on (projects)

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    // Folder where Playwright looks for *.spec.js test files
    testDir: './',

    // Maximum time (in milliseconds) one test can run before failing (30 seconds)
    timeout: 30 * 1000,

    // HTML report opens automatically after every test run
    // Options for open: 'always' | 'never' | 'on-failure'
    reporter: [['html', { open: 'always' }]],

    // Shared settings applied to every test across all projects
    use: {
        // Record a full step-by-step trace (view with npx playwright show-trace)
        // Options: 'on' | 'off' | 'on-first-retry' | 'retain-on-failure'
        trace: 'on',

        // Record a video of every test run
        // Options: 'on' | 'off' | 'retain-on-failure'
        video: 'on',

        // Capture a screenshot for every test
        // Options: 'on' | 'off' | 'only-on-failure'
        screenshot: 'on',

        // false = headed mode (visible browser window); true = headless (default)
        headless: false,
    },

    // Projects let you run the same tests across different browsers & screen sizes
    projects: [
        {
            name: 'chrome',
            use: {
                // Use locally installed Google Chrome
                channel: 'chrome',

                // viewport: null is REQUIRED so --start-maximized actually takes effect!
                viewport: null,

                // Pass Chromium command-line flags to start the window maximized
                launchOptions: {
                    args: ['--start-maximized'],
                },
            },
        },

        // Uncomment below to also run your tests in Firefox or Microsoft Edge:
        /*
        {
            name: 'firefox',
            use: {
                browserName: 'firefox',
            },
        },
        {
            name: 'edge',
            use: {
                channel: 'msedge',
                viewport: null,
                launchOptions: {
                    args: ['--start-maximized'],
                },
            },
        },
        */
    ],
});
