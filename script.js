const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let previousInput = "";
let operator = "";


function updateDisplay(value) {
    display.value = value === "" ? "0" : value;
}


function calculate(firstNumber, secondNumber, selectedOperator) {

    switch (selectedOperator) {
        case "+":
            return firstNumber + secondNumber;

        case "-":
            return firstNumber - secondNumber;

        case "*":
            return firstNumber * secondNumber;

        case "/":
            if (secondNumber === 0) {
                return "Error";
            }

            return firstNumber / secondNumber;

        case "%":
            return firstNumber % secondNumber;

        default:
            return secondNumber;
    }
}


function resetCalculator() {
    currentInput = "";
    previousInput = "";
    operator = "";

    updateDisplay("0");
}


function handleInput(value) {

    // Clear
    if (value === "AC") {
        resetCalculator();
        return;
    }


    // Delete
    if (value === "DEL") {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput);
        return;
    }


    // Number
    if (!isNaN(value)) {

        if (display.value === "Error") {
            resetCalculator();
        }

        currentInput += value;
        updateDisplay(currentInput);

        return;
    }


    // Decimal
    if (value === ".") {

        if (currentInput.includes(".")) {
            return;
        }

        if (currentInput === "") {
            currentInput = "0.";
        } else {
            currentInput += ".";
        }

        updateDisplay(currentInput);
        return;
    }


    // Operator
    if (
        value === "+" ||
        value === "-" ||
        value === "*" ||
        value === "/" ||
        value === "%"
    ) {

        if (currentInput === "" && previousInput === "") {
            return;
        }


        // Consecutive calculation
        if (
            previousInput !== "" &&
            currentInput !== "" &&
            operator !== ""
        ) {

            const result = calculate(
                Number(previousInput),
                Number(currentInput),
                operator
            );

            if (result === "Error") {
                updateDisplay("Error");

                currentInput = "";
                previousInput = "";
                operator = "";

                return;
            }

            previousInput = String(result);
            currentInput = "";

            updateDisplay(result);

        } else if (currentInput !== "") {

            previousInput = currentInput;
            currentInput = "";
        }


        operator = value;

        return;
    }


    // Equal
    if (value === "=") {

        if (
            previousInput === "" ||
            currentInput === "" ||
            operator === ""
        ) {
            return;
        }

        const result = calculate(
            Number(previousInput),
            Number(currentInput),
            operator
        );

        updateDisplay(result);

        if (result === "Error") {
            currentInput = "";
        } else {
            currentInput = String(result);
        }

        previousInput = "";
        operator = "";
    }
}


// Button Click
buttons.forEach(function (button) {

    button.addEventListener("click", function () {
        handleInput(button.dataset.value);
    });

});


// Keyboard Support
document.addEventListener("keydown", function (event) {

    const key = event.key;

    if (!isNaN(key) && key !== " ") {
        handleInput(key);
    }

    else if (key === ".") {
        handleInput(".");
    }

    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ) {
        handleInput(key);
    }

    else if (key === "Enter" || key === "=") {
        handleInput("=");
    }

    else if (key === "Backspace") {
        handleInput("DEL");
    }

    else if (key === "Escape") {
        handleInput("AC");
    }

});