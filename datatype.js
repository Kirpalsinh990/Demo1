
// 1. String
let name = "Kirpalsinh";

// 2. Number
let age = 21;

// 3. BigInt
let bigNumber = 12345678901234567890n;

// 4. Boolean
let isStudent = true;

// 5. Undefined
let address;

// 6. Null
let salary = null;

// 7. Symbol
let id = Symbol("studentID");

// 8. Object
let student = {
    name: "Kirpalsinh",
    age: 21
};

// 9. Array
let marks = [80, 90, 85];

// 10. Function
function greet() {
    return "Hello JavaScript";
}

// 11. Date Object
let today = new Date();

// 12. Regular Expression
let pattern = /hello/i;


// Checking data types using typeof

console.log("String:", typeof name);

console.log("Number:", typeof age);

console.log("BigInt:", typeof bigNumber);

console.log("Boolean:", typeof isStudent);

console.log("Undefined:", typeof address);

console.log("Null:", typeof salary);

console.log("Symbol:", typeof id);

console.log("Object:", typeof student);

console.log("Array:", typeof marks);

console.log("Function:", typeof greet);

console.log("Date:", typeof today);

console.log("Regular Expression:", typeof pattern);
