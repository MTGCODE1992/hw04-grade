// grade.js - შეფასება 0-დან 100-მდე ქულისთვის

const score = 87;
let grade;

//  ჯერ უმაღლესი შეფასება.
if (score >= 91) {
  grade = "A";
} else if (score >= 51) {
  // ჩაბარების ზღვარი 51.
  grade = "B";
} else if (score >= 0) {
  // 51-ზე ქვემოთ.
  grade = "F";
} else {
  grade = "unknown"; // Out of range 
}

// passed / not passed with ternary.
const result = score >= 51 ? "passed" : "not passed";

// იმავე შეფასება ტექსტად.
let message;
switch (grade) {
  case "A":
    message = "Excellent / შესანიშნავი";
    break;
  case "B":
    message = "Good / კარგი";
    break;
  case "F":
    message = "Try again / კიდევ სცადე";
    break;
  default:
    message = "Unknown / უცნობი";
}

console.log("Score / ქულა:", score);
console.log("Grade / შეფასება:", grade);
console.log("Result / შედეგი:", result);
console.log("Message / შეტყობინება:", message);
