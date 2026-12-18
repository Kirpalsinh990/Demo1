let str = "programming";
let target = "g";
let positions = [];

for (let i = 0; i < str.length; i++) {
    if (str[i] === target) {
        positions.push(i);
    }
}

console.log("Positions:", positions);