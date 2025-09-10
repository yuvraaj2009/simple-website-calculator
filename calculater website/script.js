let expression = '';
let history = [];

const resultElement = document.getElementById('result');
const historyElement = document.getElementById('history');

function appendValue(value) {
    expression += value;
    resultElement.value = expression;
}

function clearResult() {
    expression = '';
    resultElement.value = '';
}

function calculateResult() {
    try {
        const answer = eval(expression).toString();
        history.push(expression + " = " + answer);
        updateHistory();
        expression = answer;
        resultElement.value = answer;
    } catch {
        resultElement.value = 'Error';
    }
}

function updateHistory() {
    historyElement.innerHTML = history.slice(-5).map(entry => `<div>${entry}</div>`).join('');
}

// Allow keyboard input
resultElement.addEventListener('keydown', function (e) {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', 'Enter', 'Backspace'].includes(e.key)) {
        if (e.key === 'Enter') {
            calculateResult();
            e.preventDefault();
        }
    } else {
        e.preventDefault();
    }
});

// Sync input when typed
resultElement.addEventListener('input', function (e) {
    expression = resultElement.value;
});
