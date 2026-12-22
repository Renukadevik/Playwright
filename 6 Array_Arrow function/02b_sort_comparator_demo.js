// Week 2 Day 1 - AgenticQA JavaScript Class Notes
// Deep Dive: How sort((a, b) => a - b) works — Normal Function vs Arrow Function

let prices = [10, 5, 40, 25];

console.log('Original prices:', prices); // output: [ 10, 5, 40, 25 ]

// 1. Default sort() converts elements to STRINGS ("10", "25", "40", "5")
console.log('Default sort (as strings):', [...prices].sort()); // output: [ 10, 25, 40, 5 ]  (wrong for numbers!)

// 2. Normal named function (Ascending: low to high)
//    Rule used by sort():
//      return < 0  -> a comes before b
//      return > 0  -> b comes before a (swap)
//      return === 0 -> keep order as-is
function compareAscending(a, b) {
  return a - b;
}
console.log('Named function (ascending):', [...prices].sort(compareAscending));

// 3. Inline normal function (Ascending)
console.log('Inline function (ascending):', [...prices].sort(function (a, b) {
  return a - b;
}));

// 4. Arrow function shorthand (same logic, implicit return)
console.log('Arrow function (ascending):', [...prices].sort((a, b) => a - b));

// 5. Descending order (high to low): flip to b - a
function compareDescending(a, b) {
  return b - a;
}
console.log('Named function (descending):', [...prices].sort(compareDescending));
console.log('Arrow function (descending):', [...prices].sort((a, b) => b - a));

// 6. Live trace: watch every (a, b) pair that sort() compares
console.log('\n--- Step-by-step comparison trace (a - b) ---');
let sortedWithTrace = [...prices].sort(function (a, b) {
  let diff = a - b;
  let decision = diff < 0 ? `${a} before ${b}` : diff > 0 ? `${b} before ${a} (swap)` : 'keep order';
  console.log(`Compare a=${a}, b=${b} -> a - b = ${diff} -> ${decision}`);
  return diff;
});
console.log('Trace result:', sortedWithTrace);

// 7. Original array stays untouched because we sorted a copy [...prices]
console.log('\nOriginal prices still unchanged:', prices);
