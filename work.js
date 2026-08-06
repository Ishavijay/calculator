let firstNumber = "";
let operator = "";

function display(value) {
    document.getElementById("display").value += value;
}

function cleardisplay() {
    document.getElementById("display").value = "";
}

function add() {
    firstNumber = document.getElementById("display").value;
    operator = "+";
    cleardisplay();
}

function subtract() {
    firstNumber = document.getElementById("display").value;
    operator = "-";
    cleardisplay();
}

function multiply() {
    firstNumber = document.getElementById("display").value;
    operator = "*";
    cleardisplay();
}

function divide() {
    firstNumber = document.getElementById("display").value;
    operator = "/";
    cleardisplay();
}

function calculate() {
    let secondNumber = document.getElementById("display").value;

    let a = Number(firstNumber);
    let b = Number(secondNumber);
    let result;

    if (operator === "+") {
        result = a + b;
    } 
    else if (operator === "-") {
        result = a - b;
    } 
    else if (operator === "*") {
        result = a * b;
    } 
    else if (operator === "/") {
        if (b === 0) {
            result = "Cannot divide by zero";
        } else {
            result = a / b;
        }
    }

    document.getElementById("display").value = result;
    document.getElementById("result").textContent = "Result: " + result;

    firstNumber = "";
    operator = "";
}

function Square() {
    let number = Number(document.getElementById("display").value);
    let result = number ** 2;

    document.getElementById("display").value = result;
    document.getElementById("result").textContent = "Result: " + result;
}

function Cube() {
    let number = Number(document.getElementById("display").value);
    let result = number ** 3;

    document.getElementById("display").value = result;
    document.getElementById("result").textContent = "Result: " + result;
}

function clear() {
    document.getElementById("display").value = "";
    document.getElementById("result").textContent = "";
    firstNumber = "";
    operator = "";
}