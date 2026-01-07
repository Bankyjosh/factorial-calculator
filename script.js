
function calculateSingleFactorial(n) {
    if (n < 0) return "Undefined";
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

function calculateSumOfFactorials(n) {
    if (n < 0) return "Undefined";
    let sum = 0;
    for (let i = 0; i <= n; i++) {
        sum += calculateSingleFactorial(i);
    }
    return sum;
}

function calculateFactorials() {
    const numberInput = document.getElementById("numberInput");
    const number = parseInt(numberInput.value);

    const factorialResultElement = document.getElementById("factorialResult");
    const sumResultElement = document.getElementById("sumResult");

    if (isNaN(number) || number < 0) {
        factorialResultElement.textContent = "Invalid input (must be a non-negative integer).";
        sumResultElement.textContent = "";
        return;
    }

    const factorial = calculateSingleFactorial(number);
    const sumOfFactorials = calculateSumOfFactorials(number);

    factorialResultElement.textContent = factorial;
    sumResultElement.textContent = sumOfFactorials;
}
