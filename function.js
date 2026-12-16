let email = "myemail@gmail.com";

function emailVerifier() {
  const allowedDomains = ["@gmail.com", "@outlook.com", "@yahoo.com", "@samsung.com", "@icloud.com"];

  for (let domain of allowedDomains) {
    if (email.endsWith(domain)) {
      console.log("valid " + domain + " mail");
      return; // Stops the function right away once a match is found
    }
  }

  console.log("invalid mail");
}

emailVerifier();

const ALLOWED_DOMAINS = new Set([
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "samsung.com",
  "icloud.com",
]);

function isValidEmail(email) {
  const parts = email.trim().toLowerCase().split("@");
  return parts.length === 2 && parts[0].length > 0 && ALLOWED_DOMAINS.has(parts[1]);
}

// Usage
console.log(isValidEmail("myemail@gmail.com"));   // true
console.log(isValidEmail("  USER@ICLOUD.COM "));  // true
console.log(isValidEmail("@gmail.com"));          // false
console.log(isValidEmail("fake@evil.com"));       // false
