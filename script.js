const toggleButton = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

function setTheme(theme) {
  htmlElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  toggleButton.textContent = theme === "dark" ? "Modo Claro" : "Modo Escuro";
}

function toggleTheme() {
  const currentTheme = htmlElement.getAttribute("data-theme");
  setTheme(currentTheme === "dark" ? "light" : "dark");
}

toggleButton.addEventListener("click", toggleTheme);

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  setTheme(savedTheme);
} else {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(prefersDark ? "dark" : "light");
}

// --- Funções da calculadora ---
function appendToDisplay(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculateResult() {
  const display = document.getElementById("display");
  let expression = display.value.replace(/\^/g, "**");
  try {
    display.value = eval(expression);
  } catch {
    display.value = "Erro";
  }
}

function calculateSquareRoot() {
  const display = document.getElementById("display");
  const value = parseFloat(display.value);
  display.value = isNaN(value) ? "Erro" : Math.sqrt(value);
}
