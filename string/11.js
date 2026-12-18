let str = "JavaScript is very easy to learn";

let words = str.trim().split(/\s+/);
let count = str.trim() === "" ? 0 : words.length;

console.log("Total Words:", count);