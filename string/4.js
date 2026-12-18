let str = "Hello World";

let vowels = 0;
let consonants = 0;

str = str.toLowerCase();

for (let i = 0; i < str.length; i++) {

    if ("aeiou".includes(str[i])) {
        vowels++;
    } 
    else if (str[i] >= "a" && str[i] <= "z") {
        consonants++;
    }
}

console.log("Total Vowels: " + vowels);
console.log("Total Consonants: " + consonants);