let words = ["flower", "flow", "flight"];
let prefix = words[0];

for (let i = 1; i < words.length; i++) {
    while (!words[i].startsWith(prefix)) {
        prefix = prefix.substring(0, prefix.length - 1);
    }
}

console.log("Longest Common Prefix:", prefix);