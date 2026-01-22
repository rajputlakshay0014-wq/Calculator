const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerText;
    handleButtonClick(value);
  });
});

function handleButtonClick(value) {
  if (value === "C") {
    currentInput = "";
    display.value = "0";
    return;
  }

  if (value === "⌫") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput || "0";
    return;
  }

  if (value === "=") {
    try {
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
    return;
  }

  currentInput += value;
  display.value = currentInput;
}
