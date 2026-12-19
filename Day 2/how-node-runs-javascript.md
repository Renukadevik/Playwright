# How Node Runs JavaScript

*AgenticQA Technologies · JavaScript & Playwright Class*

Node.js uses Google's V8 engine to turn your `.js` file into running code in six steps.

## 1. Source code

- You write the code in a `.js` file, for example `function.js`.

## 2. Parse and syntax check

- The V8 parser reads the whole file into an Abstract Syntax Tree (AST).
- It checks the syntax first: a `SyntaxError` stops everything before any line runs.

## 3. Bytecode

- V8 generates bytecode from the tree.

## 4. Ignition interpreter

- Ignition executes the bytecode line by line.
- A function body only runs when the function is called.

## 5. TurboFan JIT compiler - (JIT - Just In Time)

- TurboFan compiles frequently used ("hot") code paths to machine code while the program runs.

## 6. Optimized execution

- Execution continues on the optimized machine code.

---

**Note:** V8 both interprets and compiles, which is why it is called a just-in-time (JIT) engine.

## Flowchart:

V8 Is the engin name , buils by the Google 

AST - Obstract Syntax Tree

JIT - Just In Time 

### V8 JavaScript Execution Pipeline

```
        ┌──────────────────────────────────┐
        │  1. SOURCE CODE                  │
        │     function.js                  │
        └────────────────┬─────────────────┘
                         │
                         ▼
        ┌──────────────────────────────────┐
        │  2. V8 PARSER                    │
        │     AST + Syntax Check           │
        └────────────────┬─────────────────┘
                         │
                         ├──── SyntaxError? ───►  ✖ STOP
                         │                        nothing runs
                         ▼ OK
        ┌──────────────────────────────────┐
        │  3. BYTECODE                     │
        └────────────────┬─────────────────┘
                         │
                         ▼
        ┌──────────────────────────────────┐
        │  4. IGNITION INTERPRETER         │
        │     runs line by line            │
        └────────────────┬─────────────────┘
                         │
                         ▼ hot code detected
        ┌──────────────────────────────────┐
        │  5. TURBOFAN JIT COMPILER        │
        │     hot code → machine code      │
        └────────────────┬─────────────────┘
                         │
                         ▼
        ┌──────────────────────────────────┐
        │  6. OPTIMIZED EXECUTION          │
        │     continues on machine code    │
        └──────────────────────────────────┘
```
