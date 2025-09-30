//Write a function to find mean of 5 numbers.
// function findMean(a,b,c,d,e){
//     let mean = (a+b+c+d+e)/5;
//     return mean;
// }
// let result = findMean(10,20,30,40,50);
// console.log("The mean is:",result);


/* Create a faulty calculator using JavaScript

This faulty calculator does following:
1.It takes two numbers as input from the user
2.It performs wrong operations as follow:
+ -----> -
* -----> +
- -----> /
/ -----> **
It performs these wrong operations 10% of the times
*/
let num1 = parseFloat(prompt("Enter first nubmer:"));
let num2 = parseFloat(prompt("Enter second number:"));
let operator = prompt("Enter operator");

let result;
let isFaulty = Math.random() < 0.1;

if (isFaulty) {
    switch (operator) {
        case "+":
            result = num1 - num2;
            console.log(result);
            break;
        case "-":
            result = num1 / num2;
            console.log(result);
            break;
        case "*":
            result = num1 + num2;
            console.log(result);
            break;
        case "/":
            result = num1 ** num2;
            console.log("Faulty result (used ** instead of /):", result);
            break;
        default:
            console.log("Invalid Operator");
    }
}  else {
  // Perform correct operation
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    default:
      console.log("Invalid operator");
  }
  console.log("Correct result:", result);
}