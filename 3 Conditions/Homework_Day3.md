# Week 1 Day 3 Homework: Hoisting, Scope, Conditions and Symbol

> **Submit by the next class.** If you get stuck, ask your doubts in the community.

Write each answer in its own `.js` file (for example `hw1.js`, `hw2.js`) and run it with `node hw1.js`. Paste your output below your code when you submit.

---

## 1. Hoisting: Predict the Output

Without running the code, write down what each line prints, or whether it throws an error. Then run it to check.

```javascript
console.log(a);   // 1) ?
var a = 10;

console.log(b);   // 2) ?
let b = 20;

greet();          // 3) ?
function greet() {
    console.log("Hello from a hoisted function");
}
```

In one line each, answer these:
- Why does `var` print `undefined` instead of an error?
- What is the **Temporal Dead Zone (TDZ)**?

---

## 2. Scope: Global, Function and Block

Predict which `console.log` lines work and which throw a `ReferenceError`.

```javascript
let company = "AgenticQA";          // global

function testScope() {
    var tool = "Playwright";        // function scope
    if (true) {
        var leaked = "var ignores blocks";
        let blockOnly = "let stays in the block";
    }
    console.log(company);   // a) ?
    console.log(leaked);    // b) ?
    console.log(blockOnly); // c) ?
}
testScope();
console.log(tool);          // d) ?
```

---

## 3. if...else and Boundary Values

Write a program that checks voting eligibility: **18 and above can vote**.

Test it with the boundary values **17, 18 and 19**, and make sure 18 is treated as eligible. (Hint: think about whether to use `>` or `>=`.)

---

## 4. else if: Grade Calculator

Write a function `getGrade(marks)` that prints:

| Marks | Result |
|---|---|
| above 80 | Distinction |
| above 60 | First Class |
| 35 to 60 | Second Class |
| below 35 | Fail |

Call it with `92`, `75`, `50` and `20`.

---

## 5. Nested if: ATM Withdrawal

Write a program using a **nested if**:

- First check if the card is valid.
- Only if the card is valid, check whether `balance >= withdrawAmount`.
- Print `"Card verified"`, then `"Cash withdrawn"` or `"Insufficient balance"`.
- If the card isn't valid, print `"Invalid card"`.

Test it with `cardValid = true, balance = 5000, withdrawAmount = 2000`, then with `withdrawAmount = 8000`, then with `cardValid = false`.

---

## 6. switch: Browser Selector

Write a `switch` on a variable `browser` that prints the engine:

- `"chrome"` prints `Chromium`
- `"firefox"` prints `Gecko`
- `"safari"` prints `WebKit`
- anything else prints `Unsupported browser`

Then answer:
- What happens if you remove the `break` from the `chrome` case? Try it and explain the output (fall-through).
- If `browser = 1` and your case is `case '1':`, does it match? Why or why not?

---

## 7. Optional Bonus: Symbol

```javascript
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1 === id2);     // ?

let user = { name: "Ganesh", [id1]: 101 };
console.log(user[id1]);       // ?
console.log(user[id2]);       // ?
console.log(Object.keys(user)); // ?
```

Predict each output, run it, and explain in 2 lines why two Symbols with the same description aren't equal.

---

**Happy coding!** Agentic QA · [agenticqa.io](https://agenticqa.io)
