// Block scope and scope variables demo

// ------------------------------------------------------------
// 1. What is block scope?
// ------------------------------------------------------------
// A "block" is any code inside curly braces { }.
// Examples: if { }, else { }, for { }, while { }, or just { }.
// Variables declared with let or const live ONLY inside the
// block where they are created. Once the block ends, they are gone.
//
// Think of a block like a room: what you keep inside the room
// cannot be seen from the hall outside.

// ------------------------------------------------------------
// 2. Block scope vs function scope
// ------------------------------------------------------------
// let and const -> BLOCK scoped    (stay inside their { })
// var           -> FUNCTION scoped (ignores if/for braces and
//                  "leaks" to the whole function)
//
// Example: var x = 20 written inside an if block can still be
// used after the block, anywhere in the same function.
// let z = 50 written inside an if block cannot.

// ------------------------------------------------------------
// 3. Temporal Dead Zone (TDZ) reminder
// ------------------------------------------------------------
// let and const ARE hoisted, but they are not initialized.
// From the start of their block until the line where they are
// declared, they sit in the "Temporal Dead Zone".
// Using them in the TDZ throws:
//   ReferenceError: Cannot access 'z' before initialization
// (var does not have a TDZ - it simply gives undefined.)

// ------------------------------------------------------------
// 4. Code example: let inside an if block
// ------------------------------------------------------------
function blockScopeDemo() {

    if (true) {
        // console.log(z);   // TDZ: uncomment -> Cannot access 'z' before initialization
        let z = 50;
        console.log('Inside the block:', z);   // 50  -> works
    }

    // Outside the block, but still inside the function
    console.log('Outside the block:', z);      // ReferenceError: z is not defined
}

blockScopeDemo();

// Expected output:
//   Inside the block: 50
//   ReferenceError: z is not defined   (the program stops here)
//
// Fix: move the console.log inside the block,
//      or declare z before the if block (inside the function).

