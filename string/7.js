let str = "Hello World How Are You";

let count = 0;

for (let i = 0; i < str.length; i++) {
    if (str[i] == " ") {
        count++;
    }
}

console.log("Total Spaces: " + count);