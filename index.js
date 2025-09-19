class Calculator {
  constructor(previousOperandElement, currentOperandElement) {
    this.previousOperandElement = previousOperandElement;
    this.currentOperandElement = currentOperandElement;
    this.clear();
  }

  clear() {
    this.currentOperand = "";
    this.previousOperand = "";
    this.operation = undefined;
    this.updateDisplay();
  }

  delete() {
    this.currentOperand = this.currentOperand.toString().slice(0, -1);
    this.updateDisplay();
    this.animateButton(event.target);
  }

  appendNumber(number) {
    if (number === "." && this.currentOperand.includes(".")) return;
    this.currentOperand = this.currentOperand.toString() + number.toString();
    this.updateDisplay();
    this.animateButton(event.target);
  }

  chooseOperation(operation) {
    if (this.currentOperand === "") return;
    if (this.previousOperand !== "") {
      this.compute();
    }
    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = "";
    this.updateDisplay();
    this.animateButton(event.target);
  }

  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case "+":
        computation = prev + current;
        break;
      case "-":
        computation = prev - current;
        break;
      case "×":
        computation = prev * current;
        break;
      case "÷":
        if (current === 0) {
          this.showError();
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }

    this.currentOperand = computation;
    this.operation = undefined;
    this.previousOperand = "";
    this.updateDisplay();
    this.flashDisplay();
    this.animateButton(event.target);
  }

  getDisplayNumber(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split(".")[0]);
    const decimalDigits = stringNumber.split(".")[1];
    let integerDisplay;

    if (isNaN(integerDigits)) {
      integerDisplay = "";
    } else {
      integerDisplay = integerDigits.toLocaleString("en", {
        maximumFractionDigits: 0,
      });
    }

    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  updateDisplay() {
    this.currentOperandElement.innerText =
      this.getDisplayNumber(this.currentOperand) || "0";

    if (this.operation != null) {
      this.previousOperandElement.innerText = `${this.getDisplayNumber(
        this.previousOperand
      )} ${this.operation}`;
    } else {
      this.previousOperandElement.innerText = "";
    }
  }

  animateButton(button) {
    button.classList.add("button-pressed");
    setTimeout(() => {
      button.classList.remove("button-pressed");
    }, 100);
  }

  flashDisplay() {
    const display = document.getElementById("display");
    display.classList.add("flash");
    setTimeout(() => {
      display.classList.remove("flash");
    }, 500);
  }

  showError() {
    this.currentOperandElement.classList.add("error");
    this.currentOperandElement.innerText = "Error";
    setTimeout(() => {
      this.currentOperandElement.classList.remove("error");
      this.clear();
    }, 1500);
  }
}

const previousOperandElement = document.getElementById("previous-operand");
const currentOperandElement = document.getElementById("current-operand");

const calculator = new Calculator(
  previousOperandElement,
  currentOperandElement
);

// Keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    calculator.appendNumber(key);
  } else if (key === "+" || key === "-") {
    calculator.chooseOperation(key);
  } else if (key === "*") {
    calculator.chooseOperation("×");
  } else if (key === "/") {
    event.preventDefault();
    calculator.chooseOperation("÷");
  } else if (key === "Enter" || key === "=") {
    calculator.compute();
  } else if (key === "Escape") {
    calculator.clear();
  } else if (key === "Backspace") {
    calculator.delete();
  }
});

// Touch feedback for mobile
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("touchstart", function () {
    this.style.transform = "scale(0.95)";
  });

  button.addEventListener("touchend", function () {
    this.style.transform = "scale(1)";
  });
});
