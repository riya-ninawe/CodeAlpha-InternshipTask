const display = document.getElementById("display");
const themeSwitcher = document.getElementById("themeToggle");

let expression = "";
let historyData = JSON.parse(localStorage.getItem("calcHistory")) || [];
//UPDATING THE HISTORY 
function updateHistory(expression) {
    historyData.push(expression);
    localStorage.setItem("calcHistory", JSON.stringify(historyData));
    
  }
  //FUNCTIONALITY
  function append(value) {
    const displayMap = {
      'sin': 'Math.sin',
      'cos': 'Math.cos',
      'tan': 'Math.tan',
      'log': 'Math.log',
      '√': 'Math.sqrt',
      'π': 'Math.PI'
    };
  
    if (value === 'π') {
      expression += displayMap['π']; 
    } else if (displayMap[value]) {
      expression += `${displayMap[value]}(`;
    } else {
      expression += value;
    }
  
    display.innerText = expression;
  }
  
//CLEARING DISPLAY
function clearDisplay() {
  expression = "";
  display.innerText = "0";
}
//DELETED OPTIONS
function deleteChar() {
  expression = expression.slice(0, -1);
  display.innerText = expression || "0";
}
//SPENDING CALCULATE HISTORY
function calculate() {
  try {
    const result = eval(expression.replace(/÷/g, "/").replace(/×/g, "*"));
    updateHistory(expression + " = " + result);
    display.innerText = result;
    expression = result.toString();
  } catch {
    display.innerText = "Error";
    expression = "";
  }
}
//TOGGLER
function toggleHistory() {
    const list = document.getElementById("fullHistory");
    list.style.display = list.style.display === "block" ? "none" : "block";
    populateFullHistory();
  }
  //HISTORY
  function populateFullHistory() {
    const list = document.getElementById("fullHistory");
    list.innerHTML = ""; 
    historyData.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      li.onclick = () => {
        expression = item.split("=")[0].trim();
        display.innerText = expression;
      };
      list.appendChild(li);
    });
  }
  
//KEYBARS
document.addEventListener("keydown", (e) => {
  const allowed = "0123456789/*-+.%()";
  if (allowed.includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteChar();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
//DARK TOGGLER 
themeSwitcher.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});
