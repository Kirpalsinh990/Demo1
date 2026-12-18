let salary = 30000;
let experience = 8;
let bonus;

if (experience > 10) {
    bonus = salary * 20 / 100;
} else if (experience > 5) {
    bonus = salary * 10 / 100;
} else {
    bonus = salary * 5 / 100;
}

console.log("Employee Salary = ₹" + salary);
console.log("Bonus Amount = ₹" + bonus);
console.log("Total Salary = ₹" + (salary + bonus));