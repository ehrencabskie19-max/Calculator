// ===== Variables (calculator state) =====
const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "0";     // what is shown on the display
let previousValue = null;   // first number of the calculation
let operator = null;        // "+", "-", "*", "/"
let waitingForNext = false; // true after pressing an operator or "="

// ===== Functions =====
// Shows the operation while you type (e.g. "10 + 5"), and only the result after "="
function updateDisplay() {
  let text = currentInput;

  if (operator !== null) {
    const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    text = previousValue + " " + symbols[operator];
    if (!waitingForNext) {
      text += " " + currentInput;
    }
  }

  display.textContent = text;

  // Shrink the text a little when the operation gets long so it still fits
  if (text.length > 14) {
    display.style.fontSize = "1.2rem";
  } else if (text.length > 9) {
    display.style.fontSize = "1.6rem";
  } else {
    display.style.fontSize = "";
  }
}

function inputNumber(digit) {
  if (currentInput === "Error" || waitingForNext) {
    currentInput = digit;
    waitingForNext = false;
  } else if (currentInput === "0") {
    currentInput = digit;
  } else {
    currentInput += digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (currentInput === "Error" || waitingForNext) {
    currentInput = "0.";
    waitingForNext = false;
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  updateDisplay();
}

function clearAll() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  waitingForNext = false;
  updateDisplay();
}

// Returns the answer, or null if dividing by zero
function calculate(a, b, op) {
  if (op === "+") {
    return a + b;
  } else if (op === "-") {
    return a - b;
  } else if (op === "*") {
    return a * b;
  } else if (op === "/") {
    if (b === 0) {
      return null; // division by zero
    }
    return a / b;
  }
  return b;
}

// Computes the pending operation. Returns false if the result was an error.
function evaluate() {
  const result = calculate(previousValue, parseFloat(currentInput), operator);

  if (result === null) {
    currentInput = "Error";
    previousValue = null;
    operator = null;
    waitingForNext = true;
    updateDisplay();
    return false;
  }

  // toFixed avoids floating point noise such as 0.1 + 0.2 = 0.30000000000000004
  currentInput = parseFloat(result.toFixed(10)).toString();
  previousValue = null;
  operator = null;
  waitingForNext = true;
  updateDisplay();
  return true;
}

function chooseOperator(op) {
  if (currentInput === "Error") {
    return;
  }

  // Chained calculation, e.g. 5 + 3 + 2
  if (operator !== null && !waitingForNext) {
    if (!evaluate()) {
      return;
    }
  }

  previousValue = parseFloat(currentInput);
  operator = op;
  waitingForNext = true;
  updateDisplay();
}

function pressEquals() {
  if (operator === null || waitingForNext) {
    return;
  }
  evaluate();
}

// Challenge feature helper: backspace (used by the keyboard)
function backspace() {
  if (currentInput === "Error" || waitingForNext) {
    return;
  }
  currentInput = currentInput.slice(0, -1);
  if (currentInput === "" || currentInput === "-") {
    currentInput = "0";
  }
  updateDisplay();
}

// Accepts both "/ * -" and the symbols "÷ × −" so it works with either HTML
function normalizeOperator(symbol) {
  if (symbol === "÷") {
    return "/";
  } else if (symbol === "×" || symbol === "x" || symbol === "X") {
    return "*";
  } else if (symbol === "−" || symbol === "–") {
    return "-";
  }
  return symbol;
}

// ===== Event handling: button clicks =====
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.textContent.trim();

    if (/^[0-9]$/.test(value)) {
      inputNumber(value);
    } else if (value === ".") {
      inputDecimal();
    } else if (value === "C") {
      clearAll();
    } else if (value === "=") {
      pressEquals();
    } else {
      chooseOperator(normalizeOperator(value)); // + - * /
    }

    button.blur(); // so pressing Enter later doesn't re-click this button
  });
});

// ===== Challenge: keyboard support =====
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputNumber(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault(); // stops "/" opening quick-find in some browsers
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    pressEquals();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearAll();
  }
});

updateDisplay();