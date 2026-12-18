
let age = 21;
let hasID = true;

console.log("AND (&&):", age >= 18 && hasID);

console.log("OR (||):", age >= 18 || hasID);

console.log("NOT (!):", !hasID);

// Short-circuit examples
let username = "";
console.log("OR result:", username || "Guest");

let isLoggedIn = true;
console.log("AND result:", isLoggedIn && "Welcome");
