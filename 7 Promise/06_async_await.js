// 06_async_await.js
// Week 2 Day 2: async/await (ES2017) - a cleaner way to handle Promises.
// Source: PW_WD_AUG_26 / Week2Day2 (readme.yml)
// An async function ALWAYS returns a Promise. await pauses the async function until the Promise settles.

function orderFood(foodAvailable) {
    return new Promise((resolve, reject) => {
        if (foodAvailable) {
            resolve('Food is ready');
        } else {
            reject('No delivery');
        }
    });
}

async function checkFood(foodAvailable) {
    try {
        const result = await orderFood(foodAvailable);   // waits for the resolved value
        console.log(result);
    } catch (error) {
        console.log('Error:', error);                    // catches the rejected value
    }
}

async function main() {
    await checkFood(true);    // Food is ready
    await checkFood(false);   // Error: No delivery

    // await also gives the resolved value of an async function
    async function getTitle() {
        return 'AgenticQA';
    }
    console.log('async returns a Promise:', getTitle() instanceof Promise);
    console.log('awaited value:', await getTitle());
}

main();

// Why Playwright uses async/await:
// await page.goto("url")
// await page.locator("username").fill("demomanager")
// Each browser action returns a Promise, so await makes the steps run one after another.
