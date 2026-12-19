const s1 = Symbol();
const s2 = Symbol();
console.log(s1 === s2);
console.log(s1);
console.log(s2);
console.log('----------------------')

// Example: a Symbol key only matches the SAME Symbol reference
const testId = Symbol("testId");          // our Symbol
console.log(testId);                       // Symbol(testId) -> description is only a label
const testCase = {
    title: "Login test",
    [testId]: "TC_001"                    // computed key using the Symbol
};

const otherId = Symbol("testId");         // same description, but a NEW Symbol

console.log(testCase[testId]);            // TC_001 -> same reference, property found
console.log(testCase[otherId]);           // undefined -> different Symbol, not found
console.log(testId === otherId);          // false -> description is only a label

console.log('----------------------')


// Example: two Symbols with different descriptions as keys on one object
const id1 = Symbol("employeeId");         // Symbol for employee ID
const id2 = Symbol("departmentId");       // Symbol for department

const staff = {
    name: "Ganesha",
    [id1]: 101,                           // computed key using id1
    [id2]: "QA"                           // computed key using id2
};

console.log(staff);                       // { name: 'Ganesha', [Symbol(employeeId)]: 101, [Symbol(departmentId)]: 'QA' }
console.log(id1 === id2);                 // false -> every Symbol is unique
console.log(staff[id1]);                  // 101 -> read with id1
console.log(staff[id2]);                  // QA -> read with id2
console.log('----------------------')


// Real-world example: a "framework" attaches hidden metadata using a Symbol
const meta = Symbol("meta");              // the library's private Symbol key

const user = {                            // the user's own object with normal string keys
    name: "Ganesha",
    age: 30
};

user[meta] = { createdBy: "system", version: 1 };   // library attaches metadata with the Symbol key

console.log(user);                        // shows name, age and the Symbol(meta) entry
console.log(user["meta"]);                // undefined -> the string "meta" is a different key, no collision
console.log(user[meta]);                  // { createdBy: 'system', version: 1 } -> read with the Symbol
