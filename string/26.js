let str1 = "JavaScript";
let str2 = "JavaScript";
let equal = true;

if (str1.length !== str2.length) {
    equal = false;
} else {
    for (let i = 0; i < str1.length; i++) {
        if (str1.charAt(i) !== str2.charAt(i)) {
            equal = false;
            break;
        }
    }
}

if (equal) {
    console.log("Strings are Equal");
} else {
    console.log("Strings are Not Equal");
}