// Simple Calculator Logic

// Get display elements
const previousDisplay = document.getElementById('previous');
const currentDisplay = document.getElementById('current');

// Calculator variables
let currentNum = '0';
let previousNum = '';
let operator = '';
let result = '';

// Update display function
function updateDisplay() {
    currentDisplay.textContent = currentNum;
    if (operator) {
        previousDisplay.textContent = `${previousNum} ${operator}`;
    } else {
        previousDisplay.textContent = previousNum;
    }
}

// Clear everything
function clearAll() {
    currentNum = '0';
    previousNum = '';
    operator = '';
    result = '';
    updateDisplay();
}

// Add number
function addNumber(num) {
    if (currentNum === '0') {
        currentNum = num;
    } else {
        currentNum += num;
    }
    updateDisplay();
}

// Add decimal point
function addDecimal() {
    if (!currentNum.includes('.')) {
        currentNum += '.';
        updateDisplay();
    }
}

// Choose operator
function chooseOperator(op) {
    if (currentNum === '') return;
    
    if (previousNum !== '' && operator !== '') {
        calculate();
    }
    
    operator = op;
    previousNum = currentNum;
    currentNum = '';
    updateDisplay();
}

// Calculate result
function calculate() {
    let computation;
    const prev = parseFloat(previousNum);
    const current = parseFloat(currentNum);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operator) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            computation = prev / current;
            break;
        case '%':
            computation = prev % current;
            break;
        default:
            return;
    }
    
    currentNum = computation.toString();
    operator = '';
    previousNum = '';
    updateDisplay();
}

// Add event listeners to buttons
document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent === '.') {
            addDecimal();
        } else {
            addNumber(button.textContent);
        }
    });
});

document.querySelectorAll('.operator').forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent === 'AC') {
            clearAll();
        } else if (button.textContent === '+/-') {
            currentNum = (parseFloat(currentNum) * -1).toString();
            updateDisplay();
        } else {
            chooseOperator(button.textContent);
        }
    });
});

document.querySelector('.clear').addEventListener('click', clearAll);
document.querySelector('.equals').addEventListener('click', calculate);

// Keyboard support
document.addEventListener('keydown', (event) => {
    if (event.key >= 0 && event.key <= 9) {
        addNumber(event.key);
    } else if (event.key === '.') {
        addDecimal();
    } else if (event.key === '+' || event.key === '-') {
        chooseOperator(event.key);
    } else if (event.key === '*' || event.key === 'x') {
        chooseOperator('×');
    } else if (event.key === '/') {
        chooseOperator('÷');
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
    } else if (event.key === 'Escape' || event.key === 'Delete') {
        clearAll();
    }
});

// Initialize display
updateDisplay();

// Simple demonstration
console.log("Calculator initialized!");
console.log("Simple operations:");
console.log("5 + 3 =", 5 + 3);
console.log("10 - 4 =", 10 - 4);
console.log("6 × 2 =", 6 * 2);
console.log("8 ÷ 2 =", 8 / 2);