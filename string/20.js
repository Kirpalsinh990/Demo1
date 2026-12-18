let str1 = "listen";
let str2 = "silent";

let s1 = str1.toLowerCase().split("").sort().join("");
let s2 = str2.toLowerCase().split("").sort().join("");

if (s1 === s2) {
    console.log("Strings are Anagrams");
} else {
    console.log("Strings are Not Anagrams");
}