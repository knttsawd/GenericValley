const calculatorText = document.getElementById("display");
const buttons = document.querySelectorAll("#addables button");
const clearButton = document.getElementById("clearButton");
const equalsButton = document.getElementById("equalsButton");

function containOperators(components) {
  return components.some((component) => isOperator(component));
}

function containNumbers(components) {
  return components.some((component) => /^\d+$/.test(component));
}

function isOperator(char) {
  return ["+", "-", "*", "/"].includes(char);
}

function isDigit(char) {
  return /^\d$/.test(char);
}

function calculate(expression) {
  let components = returnIndividualComponents(expression);
  if (components.length < 3 || !containNumbers(components)) {
    return "";
  }
  if (!containOperators(components)) {
    return components.join("");
  }
  while (components.length > 1) {
    evaluateOperators(components, "*");
    evaluateOperators(components, "/");
    evaluateOperators(components, "+");
    evaluateOperators(components, "-");
  }
  return components[0];
}

function evaluateOperators(components, operator) {
  while (components.includes(operator)) {
    components = evaluateExpression(components, operator);
  }
  return components;
}

function evaluateExpression(components, operator) {
  let operatorIndex = components.findIndex(
    (component) => component === operator,
  );
  if (operatorIndex === -1) {
    return components;
  }
  let leftOperand = parseFloat(components[operatorIndex - 1]);
  let rightOperand = parseFloat(components[operatorIndex + 1]);
  let result;
  switch (components[operatorIndex]) {
    case "+":
      result = leftOperand + rightOperand;
      break;
    case "-":
      result = leftOperand - rightOperand;
      break;
    case "*":
      result = leftOperand * rightOperand;
      break;
    case "/":
      result = leftOperand / rightOperand;
      break;
    default:
      throw new Error("Invalid operator");
  }
  components.splice(operatorIndex - 1, 3, result);
  return components;
}

function returnIndividualComponents(expression) {
  let currentComponent = "";
  let components = [];
  for (let i = 0; i < expression.length; i++) {
    const char = expression[i];
    if (isOperator(char)) {
      components.push(currentComponent);
      components.push(char);
      currentComponent = "";
    } else if (isDigit(char) || char === ".") {
      currentComponent += char;
    } else {
      throw new Error("Invalid character in expression");
    }
  }
  if (currentComponent) {
    components.push(currentComponent);
  }
  return components;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const buttonValue = button.textContent;
    calculatorText.value += buttonValue;
  });
});

clearButton.addEventListener("click", () => {
  calculatorText.value = "";
});

equalsButton.addEventListener("click", () => {
  try {
    calculatorText.value = calculate(calculatorText.value);
  } catch (error) {
    calculatorText.value = "Error";
  }
});
