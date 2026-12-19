// Temporal Dead Zone (TDZ) with let

function showCourse() {
  // Scope starts: course is registered here, but it is not ready yet

  // TDZ region: using course before its declaration line throws
  try {
    console.log("Before declaration:", course);
  } catch (error) {
    console.log("Before declaration:", error.name + ": " + error.message);
  }

  // Declaration line: the TDZ ends here
  let course = "Playwright";

  // Safe to use
  console.log("After declaration:", course);
}

// Contrast: var has no TDZ, it starts as undefined
function showVarCourse() {
  console.log("var before declaration:", course); // undefined, no error
  var course = "Playwright";
  console.log("var after declaration:", course);
}

showCourse();
showVarCourse();

// Function hoisting: a function declaration is fully hoisted
// Call before the declaration line: this still works
greet();

function greet() {
  console.log("Hello from greet");
}
