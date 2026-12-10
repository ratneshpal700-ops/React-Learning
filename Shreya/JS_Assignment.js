
console.log("1. Introduction to JavaScript");
console.log("Hello, JavaScript!");

console.log("\n2. Variables");

var name = "Shreya";
let age = 21;
const country = "India";

console.log(name);
console.log(age);
console.log(country);

console.log("\n3. Data Types");

let a = "Hello";
let b = 25;
let c = true;
let d;
let e = null;
let f = [10, 20, 30];
let g = { name: "Shreya", age: 21 };

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(typeof d);
console.log(typeof e);
console.log(typeof f);
console.log(typeof g);

console.log("\n4. Operators");

let x = 10;
let y = 5;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);

x += 2;
console.log(x);

console.log(x > y);
console.log(x === y);
console.log(x > 5 && y < 10);
console.log(x > 15 || y < 10);
console.log(!(x > y));

console.log("\n5. Type Conversion and Coercion");

let num = Number("20");
let result = "20" + 10;

console.log(num);
console.log(result);

console.log("\n6. Conditional Statements");

let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}

let day = 2;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid day");
}

console.log("\n7. Loops");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

let j = 1;

do {
    console.log(j);
    j++;
} while (j <= 5);

console.log("\n8. Break and Continue");

for (let k = 1; k <= 5; k++) {
    if (k === 3) {
        break;
    }
    console.log(k);
}

for (let k = 1; k <= 5; k++) {
    if (k === 3) {
        continue;
    }
    console.log(k);
}

console.log("\n9. Functions");

function greet() {
    console.log("Hello, welcome to JavaScript!");
}

greet();

console.log("\n10. Function Parameters and Return Values");

function add(a, b) {
    return a + b;
}

let sum = add(10, 20);

console.log("Sum =", sum);
