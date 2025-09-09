const { capitalize, reverse, contains } = require("./stringUtils.js");

console.log("=== capitalize ===");
console.log(capitalize("hello world"));
console.log(capitalize("javaScript"));
console.log(capitalize(""));
console.log(capitalize(undefined));
console.log(capitalize(123));

console.log("\n=== reverse ===");
console.log(reverse("racecar"));
console.log(reverse("hello"));
console.log(reverse(""));
console.log(reverse(null));

console.log("\n=== contains ===");
console.log(contains("kansas city", "city"));
console.log(contains("launchcode", "code"));
console.log(contains("launchcode", "xyz"));
console.log(contains("any string", ""));
console.log(contains("abc", 123));
console.log(contains(undefined, "a"));