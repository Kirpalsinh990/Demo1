let password = "Hello@123";

if (password.length < 8) {
    console.log("Weak Password");
} else if (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
) {
    console.log("Strong Password");
} else {
    console.log("Medium Password");
}