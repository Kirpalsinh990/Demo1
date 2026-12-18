let str = "programming";
let result = "";

for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j < str.length; j++) {
        if (str[i] === str[j]) {
            result = str[i];
            break;
        }
    }

    if (result !== "") {
        break;
    }
}

console.log("First Repeating:", result);