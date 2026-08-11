// ================================
// Calculator State
// ================================

let currentNumber = "";
let previousNumber = "";
let operator = null;


// ================================
// Display
// ================================

function updateDisplay() {

    const currentDisplay = document.getElementById("current-operation");
    const previousDisplay = document.getElementById("previous-operation");

    currentDisplay.innerText = currentNumber || "0";

    if (operator !== null) {
        previousDisplay.innerText =
            `${previousNumber} ${getOperatorSymbol(operator)}`;
    } else {
        previousDisplay.innerText = "";
    }
}


// ================================
// Add Number
// ================================

function appendNumber(number) {

    // Prevent multiple decimal points
    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    // Prevent unnecessary leading zeros
    if (currentNumber === "0" && number !== ".") {
        currentNumber = number;
    } else {
        currentNumber += number;
    }

    updateDisplay();
}


// ================================
// Choose Operator
// ================================

function chooseOperator(selectedOperator) {

    if (currentNumber === "" && previousNumber === "") {
        return;
    }

    if (currentNumber === "" && previousNumber !== "") {
        operator = selectedOperator;
        updateDisplay();
        return;
    }

    if (previousNumber !== "" && operator !== null) {
        calculate();
    }

    previousNumber = currentNumber;
    currentNumber = "";
    operator = selectedOperator;

    updateDisplay();
}


// ================================
// Calculate Result
// ================================

function calculate() {

    if (previousNumber === "" || currentNumber === "" || operator === null) {
        return;
    }

    const firstNumber = parseFloat(previousNumber);
    const secondNumber = parseFloat(currentNumber);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                alert("Cannot divide by zero!");

                clearDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        default:
            return;
    }

    // Remove unnecessary decimal places
    result = Number(result.toFixed(10));

    currentNumber = result.toString();
    previousNumber = "";
    operator = null;

    updateDisplay();
}


// ================================
// Clear Calculator
// ================================

function clearDisplay() {

    currentNumber = "";
    previousNumber = "";
    operator = null;

    updateDisplay();
}


// ================================
// Delete Last Number
// ================================

function deleteNumber() {

    if (currentNumber.length > 0) {

        currentNumber =
            currentNumber.slice(0, -1);

    }

    updateDisplay();
}


// ================================
// Percentage
// ================================

function percentage() {

    if (currentNumber === "") {
        return;
    }

    const number = parseFloat(currentNumber);

    currentNumber = (number / 100).toString();

    updateDisplay();
}


// ================================
// Operator Symbols
// ================================

function getOperatorSymbol(operator) {

    switch (operator) {

        case "+":
            return "+";

        case "-":
            return "−";

        case "*":
            return "×";

        case "/":
            return "÷";

        default:
            return "";
    }
}


// ================================
// Keyboard Support
// ================================

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    // Decimal
    else if (key === ".") {
        appendNumber(".");
    }

    // Operators
    else if (key === "+") {
        chooseOperator("+");
    }

    else if (key === "-") {
        chooseOperator("-");
    }

    else if (key === "*") {
        chooseOperator("*");
    }

    else if (key === "/") {
        event.preventDefault();
        chooseOperator("/");
    }

    // Enter / =
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        deleteNumber();
    }

    // Escape
    else if (key === "Escape") {
        clearDisplay();
    }

    // Percentage
    else if (key === "%") {
        percentage();
    }

});