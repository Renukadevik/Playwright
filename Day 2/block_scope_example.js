// Block scope: let and const vs var

function showScope() {
  if (true) {
    // Inside block: let, const and var all work here
    let course = "Playwright";
    const batch = "Dec 14";
    var trainer = "Ganesh";
    console.log("Inside block:", course, batch, trainer);
  }

  // Outside block

  // var leak: var ignores the { } block, so it is still available here
  console.log("Outside block (var):", trainer);

  // let error: let and const stay inside the block
  try {
    console.log("Outside block (let):", course);
  } catch (error) {
    console.log("Outside block (let):", error.name + ": " + error.message);
  }

  // const error: const also stays inside the block
  try {
    console.log("Outside block (const):", batch);
  } catch (error) {
    console.log("Outside block (const):", error.name + ": " + error.message);
  }
}

showScope();
