//factorial of a number

function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  } else {
    return n * factorial(n - 1); // recursive call
  }
}

// Example
let num = 5;
console.log("Factorial of " + num + " is: " + factorial(num));