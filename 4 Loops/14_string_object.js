// 14_string_object.js
// 2. String objects
// A String object is a string created using the new String() constructor.

let str = new String("Hello");
console.log(str);          // [String: 'Hello']
console.log(typeof str);   // object  (a String object, not a primitive string)

console.log('----------------------');

// String literal vs String object
let literal = "Hello";
let object = new String("Hello");

console.log(typeof literal);       // string
console.log(typeof object);        // object

console.log(literal == object);    // true  (loose == compares the text "Hello")
console.log(literal === object);   // false (strict === : string vs object, different types)

console.log('----------------------');

// Two String objects are two different objects, even with the same text
let o1 = new String("Hello");
let o2 = new String("Hello");
console.log(o1 === o2);            // false
console.log(o1 == o2);             // false

console.log(object.valueOf());     // Hello (the primitive text inside the object)

// Tip: use string literals. new String() creates an object, which can surprise you in === checks.

// Expected output:
// [String: 'Hello']
// object
// ----------------------
// string
// object
// true
// false
// ----------------------
// false
// false
// Hello
