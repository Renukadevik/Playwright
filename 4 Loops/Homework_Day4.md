# Week 1 Day 4 Homework: Operators, Loops and Strings

> **Submit by the next class.** If you get stuck, ask your doubts in the community.

Write each answer in its own `.js` file (for example `hw1.js`, `hw2.js`) and run it with `node hw1.js`. Paste your output below your code when you submit.

---

## 1. Logical Operators by Hand

Without running any code, write down `true` or `false` for each line. Then run it in Node to check yourself.

```javascript
let age = 17;
let hasTicket = true;
let isLoggedIn = false;

console.log(age >= 18 && hasTicket);    // a) ?
console.log(age >= 18 || hasTicket);    // b) ?
console.log(!isLoggedIn && hasTicket);  // c) ?
```

**Remember the truth table:**

| A | B | A && B | A \|\| B | !A |
|---|---|---|---|---|
| true | true | true | true | false |
| true | false | false | true | false |
| false | true | false | true | true |
| false | false | false | false | true |

---

## 2. for Loop: Print 1 to 10

Write a `for` loop that prints the numbers **1 to 10**, one per line.

```javascript
for (/* initialization */; /* condition */; /* increment */) {
    // print the number
}
```

---

## 3. while Loop: Even Numbers 2 to 20

Write a `while` loop that prints the even numbers **2, 4, 6 ... 20**.

Hint: create the counter **before** the loop, and update it **inside** the body. If you forget the update, you get an infinite loop.

---

## 4. do...while: Runs at Least Once

Write a `do...while` loop that prints `"Welcome to the login page"` **once**, even though its condition is `false` from the start.

```javascript
let attempts = 0;
do {
    // print the message
    // increase attempts
} while (attempts < 0);
```

Then answer in one line: would a `while` loop with the same condition print anything? Why or why not?

---

## 5. printOddNumbers: Two Ways

Write a function `printOddNumbers` that prints the odd numbers from **1 to 25**.

- **Version 1:** loop from 1 to 25 and use `if (n % 2 !== 0)` to decide what to print.
- **Version 2:** start at 1 and step by 2 (`i = i + 2`) with **no `if` at all**.

Expected output for both versions:

```
1 3 5 7 9 11 13 15 17 19 21 23 25
```

Bonus question: how many times does each loop run?

---

## 6. Concept Question: String Literal vs String Object

Run this code and explain the output in your own words (2 or 3 lines).

```javascript
let a = "Testleaf";
let b = new String("Testleaf");

console.log(typeof a);   // ?
console.log(typeof b);   // ?
```

What is the difference between a string literal and a string object? Which one do we use in real Playwright projects?

---

## 7. Optional Bonus: Reverse "Testleaf"

Using a `for` loop, print the word `"Testleaf"` in reverse order.

```javascript
let str = "Testleaf";
let rev = "";
for (/* start from the last character */) {
    // add each character to rev
}
console.log(rev);   // expected: faeltseT
```

Hint: the last character is at index `str.length - 1`, and you can read one character with `str[i]`.

---

**Happy coding!** Agentic QA · [agenticqa.io](https://agenticqa.io)
