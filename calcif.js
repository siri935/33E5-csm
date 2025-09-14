const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter first number: ", num1 => {
  readline.question("Enter second number: ", num2 => {
    readline.question("Enter operator (+, -, *, /): ", operator => {
      num1 = parseFloat(num1);
      num2 = parseFloat(num2);
      let result;

      if (operator === "+") {
        result = num1 + num2;
      } else if (operator === "-") {
        result = num1 - num2;
      } else if (operator === "*") {
        result = num1 * num2;
      } else if (operator === "/") {
        result = num2 !== 0 ? num1 / num2 : "Error! Division by zero.";
      } else {
        result = "Invalid operator!";
      }

      console.log("Result: " + result);
      readline.close();
    });
  });
});
