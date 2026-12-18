let str = "abababab";
let sub = "ab";
let count = 0;

for (let i = 0; i <= str.length - sub.length; i++) {
    let match = true;

    for (let j = 0; j < sub.length; j++) {
        if (str[i + j] !== sub[j]) {
            match = false;
            break;
        }
    }

    if (match) {
        count++;
    }
}

console.log("Total Occurrences:", count);