





















// question.js
// Question: Is var declared inside an if block block-scoped or function-scoped?
// Answer: var is FUNCTION-scoped. It ignores the { } of if/for blocks.

function demo() {

    // 1. Before the block: var x is hoisted to the top of demo() as undefined
    console.log('Before the block:', x);        // undefined

    // 2. Inside the block: var x is declared and assigned here
    if (true) {
        var x = 20;
        console.log('Inside the block:', x);    // 20
    }

    // 3. After the block, still inside the function: x is still visible
    console.log('After the block:', x);         // 20
}

demo();

// 4. Outside the function: x does not exist here
console.log('Outside the function:', x);        // ReferenceError: x is not defined

// Try it: change "var x = 20" to "let x = 20".
// Now step 1 throws a ReferenceError (TDZ), and step 3 would too, because let is block-scoped.
