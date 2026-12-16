console.log("branch")
let email="myemail@gmail.com";
function emailverifyer() {
  if(email.includes("@gmail.com")){
    console.log("valid @gmail.com mail")
  }else{
    console.log("invalid @gmail.com mail")
  }if (email.includes("@outlook.com")) {
    console.log("valid @outlook.com mail")
  } else {
    console.log("invalid @outlook.com mail")
  }if (email.includes("@yahoo.com")) {
    console.log("valid @yahoo.com mail")
  } else {
    console.log("invalid @yahoo.com mail")
  }if (email.includes("samsungmail.com")) {
    console.log("valid samsung.com mail")
  } else {
    console.log("invalid samsung.com mail")
  }
}
emailverifyer()
//or
function emailVerifier() {
  const allowedDomains = ["@gmail.com", "@outlook.com", "@yahoo.com", "@samsung.com","icloud.com"];
  const matchedDomain = allowedDomains.find(domain => email.endsWith(domain));

  if (matchedDomain) {
    console.log(`valid ${matchedDomain} mail`);
  } else {
    console.log("invalid mail");
  }
}
emailVerifier1();
