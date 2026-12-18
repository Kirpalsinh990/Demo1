let str = "programming";
let frequency = {};
let min = Infinity;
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
    if (frequency[char] < min) {
        min = frequency[char];
        result = char;
    }
}

console.log("Least Frequent Character:", result);
console.log("Frequency:", min);