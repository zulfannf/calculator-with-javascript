function appendToDisplay(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value ='';
}

function isValidExpression(expr) {
    return /^[0-9+\-*/(). ]+$/.test(expr);
}

function calculatorResult() {
    const expr = document.getElementById('display').value;

    if (!isValidExpression(expr)) {
        document.getElementById('display').value = "Invalid Input";
        return;
    }

    try {
        const result = new Function("return " + expr)();
        document.getElementById("display").value = result;
    } catch (error) {
        document.getElementById("display").value = "Error";
    }
}