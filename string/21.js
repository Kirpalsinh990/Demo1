let str = "programming";
let frequency = {};
let max = 0;
let result = "";

for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (frequency[char]) {
        frequency[char]++;
    } else {
        frequency[char] = 1;
    }
}

for (let char in frequency) {
    if (frequency[char] > max) {
        max = frequency[char];
        result = char;
    }
}

console.log("Most Frequent Character:", result);
console.log("Frequency:", max);