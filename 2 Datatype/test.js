const empName = "Ganesh"
const empNo = 4562

console.log("employee name is", empName);
console.log("Total:", 3 + 4);
console.log(typeof empName);
console.log(`Hello, ${empName}!`);
console.log(`Emp No: ${empNo}!`);

console.log('------------------')


var phoneNumber = 567809876
//(-(2⁵³ - 1) to (2⁵³ - 1))
console.log(phoneNumber + typeof phoneNumber);

//console.log(typeof phoneNumber);

console.log('------------------')


console.log(Number.MAX_SAFE_INTEGER);
console.log(9007199254740992 === 9007199254740993);
console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(4));


console.log('------------------')

var empName1 = "Ganesh"
console.log(empName1[1])

console.log('------------------')


var accountNumber
console.log(accountNumber);
console.log(typeof accountNumber);


console.log('------------------')


let person = { name: "Ganesh", age: 25 };
let colors = ["Red", "Blue", "Green"];
console.log(typeof person);
console.log(typeof colors);
console.log(person.name)
console.log(person.age)
console.log(colors[1])

let person1 = person
console.log(person1.name)

console.log('------------------')


const order = {
orderId: "ORD-000451",
paymentStatus: true,
transactionId: 9007199254740993n,
cart: {
items: [
{ sku: "BK-101", qty: 2, price: 499.5 },
{ sku: "PN-220", qty: 1, price: 150 },
],
total: 1149,
},
coupon: null,
};

console.log(typeof(order))

console.log(order.cart.items[1].sku)

console.log('------------------')


/* let course = "Selenium"
course = "playwright"
//reassigned
let course = "playwright" //redeclared
// -> SyntaxError: Identifier 'course' has
// already been declared (if uncommented)
console.log(course) */ 

console.log('------------------')

function greet() {
    console.log(3 + 5);
}
let test12=greet()
console.log(test12) // prints: undefined


function greet1() {
    return(3 + 5);
}
let test123=greet1()
console.log(test123) // prints: undefined








