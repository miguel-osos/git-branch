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
