let str1 = "hello";
let str2 = "llohe";

let combined = str1 + str1;

if (str1.length === str2.length && combined.includes(str2)) {
    console.log("Strings are Rotation");
} else {
    console.log("Strings are Not Rotation");
}