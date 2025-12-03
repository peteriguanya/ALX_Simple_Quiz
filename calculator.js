// calculator.js

function add(number1, number2) {
    return number1 + number2;
}

function subtract(number1, number2) {
    return number1 - number2;
}

function multiply(number1, number2) {
    return number1 * number2;
}

function divide(number1, number2) {
    if (number2 === 0) {
        return 'Error: Division by zero';
    }
    return number1 / number2;
}

document.addEventListener('DOMContentLoaded', function () {
    const getValues = () => {
        const n1 = parseFloat(document.getElementById('number1').value);
        const n2 = parseFloat(document.getElementById('number2').value);
        // If inputs are empty or not a number, default to 0
        return [isNaN(n1) ? 0 : n1, isNaN(n2) ? 0 : n2];
    };

    const resultSpan = document.getElementById('calculation-result');

    document.getElementById('add').addEventListener('click', function () {
        const [a, b] = getValues();
        resultSpan.textContent = add(a, b);
    });

    document.getElementById('subtract').addEventListener('click', function () {
        const [a, b] = getValues();
        resultSpan.textContent = subtract(a, b);
    });

    document.getElementById('multiply').addEventListener('click', function () {
        const [a, b] = getValues();
        resultSpan.textContent = multiply(a, b);
    });

    document.getElementById('divide').addEventListener('click', function () {
        const [a, b] = getValues();
        const res = divide(a, b);
        resultSpan.textContent = res;
    });
});
