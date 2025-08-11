let inputField = document.querySelector(".input");
let currentInput = "";

// Append characters to the input
function appendToInput(value) {
    if (value === "C") {
        clearInput();
    } else if (value === "←") {
        backspace();
    } else if (value === "=") {
        calculate();
    } else {
        currentInput += value;
        inputField.value = currentInput;
    }
}

// Clear the input
function clearInput() {
    currentInput = "";
    inputField.value = "";
}

// Remove last character
function backspace() {
    currentInput = currentInput.slice(0, -1);
    inputField.value = currentInput;
}

// Calculate result
function calculate() {
    try {
        // Avoid eval security risks in real apps; safe here for local calculator
        let result = eval(currentInput);
        inputField.value = result;
        currentInput = result.toString();
    } catch (error) {
        inputField.value = "Error";
        currentInput = "";
    }
}