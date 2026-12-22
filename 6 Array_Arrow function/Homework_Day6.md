# Week 2 Day 1 Homework: Array Methods and Functions

> **Submit by the next class.** If you get stuck, ask your doubts in the community.

Write each answer in its own `.js` file (for example `hw1.js`, `hw2.js`) and run it with `node hw1.js`. Paste your output below your code when you submit.

---

## 1. Add and Remove: Predict the Output

Without running the code, write down what each line prints. Then run it to check.

```javascript
let pages = ["login", "home"];
console.log(pages.push("leads"));   // 1) ?
pages.unshift("start");
console.log(pages);                 // 2) ?
console.log(pages.pop());           // 3) ?
pages.shift();
console.log(pages);                 // 4) ?
```

---

## 2. Search Methods

Using `let results = ["pass", "fail", "pass", "skip", "fail"];`, print:

- whether the array includes `"skip"` and `"blocked"`
- the **first** index of `"fail"`
- the **last** index of `"fail"`
- the index of `"blocked"` (what value do you get, and why?)

---

## 3. join, reverse and sort

```javascript
let browsers = ["webkit", "chrome", "firefox"];
let prices = [100, 25, 9, 40];
```

- Print `webkit | chrome | firefox` using `join`.
- Reverse `browsers` and print it.
- Sort `browsers` alphabetically.
- Sort `prices` from low to high and from high to low. Why does the default `sort()` put `100` before `25`?

---

## 4. concat and Array.isArray

- Merge `[1, 2]` and `[3, 4]` with `concat` and print the result. Is the first array changed?
- Check with `Array.isArray` whether `[1, 2]`, `"hello"` and `42` are arrays.

---

## 5. Named Function: Parameters, Arguments and return

- Write a named function `area(length, width)` that **returns** length × width. Store `area(5, 3)` in a variable and print it.
- In comments, label the **parameters** and the **arguments**.
- Write a second version that uses `console.log` instead of `return`, store its result, and print it. Explain the difference in one line.

---

## 6. Function Expression and Arrow Function

- Write a function expression `isEven` that returns `true` for even numbers.
- Rewrite it as an arrow function with an **implicit** return.
- Print the result for `8` and `7`.

---

## 7. Optional Bonus: Callback and process.argv

- Write a function `logout(callback)` that prints `"Logged out"` and then runs the callback. Pass a function that prints `"Browser closed"`.
- Write `greet.js` that reads a name from the terminal with `process.argv[2]` and prints `Hello, <name>`. Run it as `node greet.js Ganesh`.
- Bonus: print only the duplicate elements of `[1, 2, 3, 2, 4, 5, 1, 4, 9, 7]`.

---

**Happy coding!** Agentic QA · [agenticqa.io](https://agenticqa.io)
