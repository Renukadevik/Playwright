// 1. Logical Operators by Hand
let age = 17;
let hasTicket = true;
let isLoggedIn = false;

console.log(age >= 18 && hasTicket);    // a) ?
console.log(age >= 18 || hasTicket);    // b) ?
console.log(!isLoggedIn && hasTicket);  // c) ?

//2. for Loop: Print 1 to 10
for (let i=1; i<=10; i++) {
    console.log("print line : ",i);
}

// 3. while Loop: Even Numbers 2 to 20
let num = 2;
while (num <= 20) {
    if (num % 2 == 0) {
        console.log('While using Even', num);
        num++;
    }else{
        num++;
    }  
}

//4. do...while: Runs at Least Once
let attempts = 0;
do {
    console.log("Attempt number: ", attempts);
    attempts++;
} while (attempts < 0);

// 5. printOddNumbers: Two Ways
function printOddNumbers() {
    // Way 1: for loop
    for (let i = 1; i <= 20; i++) {
        if (i % 2 !== 0) {
            console.log("Odd number (for loop):", i);
        }
    }

    // Way 2: while loop
    let j = 1;
    while (j <= 20) {
        if (j % 2 !== 0) {
            console.log("Odd number (while loop):", j);
        }
        j++;
    }
}

//6. Concept Question: String Literal vs String Object
let a = "Testleaf";
let b = new String("Testleaf");

console.log(typeof a);   // ?
console.log(typeof b);   // ?

//7. Optional Bonus: Reverse "Testleaf"
function reverseString(str) {
    let reversed = '';  
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}


