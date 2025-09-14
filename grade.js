
function calculateGrade(marks) {
  if (marks >= 90 && marks <= 100) {
    return "A+";
  } else if (marks >= 80) {
    return "A";
  } else if (marks >= 70) {
    return "B";
  } else if (marks >= 60) {
    return "C";
  } else if (marks >= 50) {
    return "D";
  } else if (marks >= 0) {
    return "F";
  } else {
    return "Invalid marks";
  }
}

// Example usage
let studentName = "John";
let marks = 85;

console.log("Student: " + studentName);
console.log("Marks: " + marks);
console.log("Grade: " + calculateGrade(marks));
