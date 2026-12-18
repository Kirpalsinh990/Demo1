let str = "JavaScript programming is interesting";
let words = str.split(" ");
let longest = "";

for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
        longest = words[i];
    }
}

console.log("Longest Word:", longest);