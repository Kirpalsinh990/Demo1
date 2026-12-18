let str = "madam";

let reverse = str.split("").reverse().join("");

if (str == reverse) {
    console.log("Palindrome String");
} else {
    console.log("Not a Palindrome String");
}