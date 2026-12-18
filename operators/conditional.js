
// 1. IF Statement
let age = 20;

if (age >= 18) {
    console.log("IF: Eligible to vote");
}


// 2. IF-ELSE Statement
let number = 10;

if (number > 0) {
    console.log("IF-ELSE: Positive number");
}
else {
    console.log("IF-ELSE: Negative number");
}


// 3. IF-ELSE-IF Statement
let marks = 85;

if (marks >= 90) {
    console.log("Grade: A+");
}
else if (marks >= 80) {
    console.log("Grade: A");
}
else if (marks >= 70) {
    console.log("Grade: B");
}
else if (marks >= 35) {
    console.log("Grade: Pass");
}
else {
    console.log("Grade: Fail");
}


// 4. Nested IF Statement
let studentAge = 21;
let hasID = true;

if (studentAge >= 18) {
    if (hasID === true) {
        console.log("Nested IF: Entry allowed");
    }
    else {
        console.log("Nested IF: ID required");
    }
}
else {
    console.log("Nested IF: Under age");
}


// 5. SWITCH Statement
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid day");
}


// 6. TERNARY Operator
let userAge = 20;

let result = userAge >= 18
    ? "Eligible"
    : "Not Eligible";

console.log("Ternary:", result);


// 7. Nested Ternary Operator
let score = 75;

let grade = score >= 90 ? "A+" :
            score >= 80 ? "A" :
            score >= 70 ? "B" :
            score >= 35 ? "Pass" : "Fail";

console.log("Nested Ternary Grade:", grade);
