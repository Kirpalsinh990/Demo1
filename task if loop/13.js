let amount = 6000;
let discount;
let total;

if (amount > 5000) {
    discount = amount * 20 / 100;
} else if (amount > 3000) {
    discount = amount * 10 / 100;
} else if (amount > 1000) {
    discount = amount * 5 / 100;
} else {
    discount = 0;
}

total = amount - discount;

console.log("Purchase Amount = ₹" + amount);
console.log("Discount = ₹" + discount);
console.log("Final Amount = ₹" + total);