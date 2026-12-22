

let age = 17;
let hasTicket = true;
let isLoggedIn = false;

console.log(age >= 18 && hasTicket);    // a) False
console.log(age >= 18 || hasTicket);    // b) True
console.log(!isLoggedIn && hasTicket);  // c) True


let a = "Testleaf";
let b = new String("Testleaf");

console.log(typeof a);   // ?
console.log(typeof b);   // ?


let str = "Testleaf";
let rev = "";
for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
}
console.log(rev);   // expected: faeltseT