// Capitalize the first character of a string.

function capitalize(str) {
  if (typeof str !== "string" || str.length === 0) return "";
  return str[0].toUpperCase() + str.slice(1);
}

// Reverse the characters in a string.

function reverse(str) {
  if (typeof str !== "string" || str.length === 0) return "";
  return str.split("").reverse().join("");
}

//Check whether substr appears in str.

function contains(str, substr) {
  if (typeof str !== "string" || typeof substr !== "string") return false;
  if (substr.length === 0) return true;
  return str.includes(substr);
}

// Export

module.exports = { capitalize, reverse, contains };