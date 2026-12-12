
const display = document.getElementById("display");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

// Show numbers and operators
function updateDisplay() {
    if (operator === null) {
        display.value = currentInput;
    } else {
        const symbol = {
            "+": "+",
            "-": "−",
            "*": "×",
            "/": "÷",
            "%": "%"
        }[operator];

        display.value = firstNumber + " " + symbol +
            (waitingForSecondNumber ? "" : " " + currentInput);
    }
}

// Enter numbers
function appendNumber(number) {
    if (currentInput === "Error") {
        clearDisplay();
    }

    if (waitingForSecondNumber) {
        currentInput = number;
        waitingForSecondNumber = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Enter decimal point
function appendDecimal() {
    if (currentInput === "Error") {
        clearDisplay();
    }

    if (waitingForSecondNumber) {
        currentInput = "0.";
        waitingForSecondNumber = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    if (operator !== null && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = Number(currentInput);
    operator = selectedOperator;
    waitingForSecondNumber = true;

    updateDisplay();
}

// Calculate result
function calculate() {
    if (operator === null || waitingForSecondNumber) {
        return;
    }

    const secondNumber = Number(currentInput);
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
                currentInput = "Error";
                resetCalculation();
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;

        case "%":
            if (secondNumber === 0) {
                currentInput = "Error";
                resetCalculation();
                updateDisplay();
                return;
            }
            result = firstNumber % secondNumber;
            break;

        default:
            return;
    }

    currentInput = String(Number(result.toPrecision(10)));

    resetCalculation();
    updateDisplay();
}

// Clear calculator
function clearDisplay() {
    currentInput = "0";
    resetCalculation();
    updateDisplay();
}

// Delete last digit
function deleteLast() {
    if (currentInput === "Error") {
        clearDisplay();
        return;
    }

    if (waitingForSecondNumber) {
        operator = null;
        firstNumber = null;
        waitingForSecondNumber = false;
        updateDisplay();
        return;
    }

    currentInput = currentInput.slice(0, -1) || "0";
    updateDisplay();
}

// Reset calculation
function resetCalculation() {
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}
