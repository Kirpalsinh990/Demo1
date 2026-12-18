let str1 = "programming";
let str2 = "program";
let result = "";

for (let i = 0; i < str1.length; i++) {
    if (str2.includes(str1[i]) && !result.includes(str1[i])) {
        result += str1[i];
    }
}

console.log("Common Characters:", result);