let str = "JavaScript is very easy to learn";
let words = str.split(" ");
let shortest = words[0];

for (let i = 0; i < words.length; i++) {
    if (words[i].length < shortest.length) {
        shortest = words[i];
    }
}

console.log("Shortest Word:", shortest);