let billAmount = 1000;
let gstRate = 18;

let gstAmount = (billAmount * gstRate) / 100;

let totalBill = billAmount + gstAmount;

console.log("Original Bill:", billAmount);
console.log("GST Rate:", gstRate + "%");
console.log("GST Amount:", gstAmount);
console.log("Total Bill:", totalBill);
