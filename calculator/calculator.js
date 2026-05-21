const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');

let currentInput = '';
let previousInput = '';
let operator = null;

document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    switch (action) {
      case 'digit':
        currentInput += value;
        resultDisplay.textContent = currentInput;
        break;

      case 'operator':
        previousInput = currentInput !== '' ? currentInput : previousInput;
        operator = value;
        currentInput = '';
        expressionDisplay.textContent = `${previousInput} ${operator}`;
        break;

      case 'equals':
        if (currentInput === '' || operator === null) return;
        const a = parseFloat(previousInput);
        const b = parseFloat(currentInput);
        let result;
        switch (operator) {
          case '+': result = a + b; break;
          case '-': result = a - b; break;
          case '*': result = a * b; break;
          case '/': result = a / b; break;
        }
        expressionDisplay.textContent = `${previousInput} ${operator} ${currentInput} =`;
        resultDisplay.textContent = result;
        currentInput = String(result);
        previousInput = '';
        operator = null;
        break;

      case 'clear':
        currentInput = '';
        previousInput = '';
        operator = null;
        resultDisplay.textContent = '0';
        expressionDisplay.textContent = '';
        break;

      case 'decimal':
        if (currentInput.includes('.')) return;
        currentInput += '.';
        resultDisplay.textContent = currentInput;
        break;

      case 'sign':
        if (currentInput === '') return;
        currentInput = String(parseFloat(currentInput) * -1);
        resultDisplay.textContent = currentInput;
        break;
    }
  });
});