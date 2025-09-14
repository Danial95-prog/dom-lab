/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let firstOperand = '';
let secondOperand = '';
let operator = '';
let resultDisplayed = false;
/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');
/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', handleButtonClick);
});
/*-------------------------------- Functions --------------------------------*/
function handleButtonClick(event) {
  const value = event.target.innerText;

  if (value === 'C') {
    clearCalculator();
    return;
  }
}

if (value === '=') {
    if (firstOperand && secondOperand && operator) {
      const result = operate(Number(firstOperand), Number(secondOperand), operator);
      display.innerText = result;
      firstOperand = result.toString();
      secondOperand = '';
      operator = '';
      resultDisplayed = true;
    }
    return;
  }

  if (['+', '-', '*', '/'].includes(value)) {
    if (firstOperand && !secondOperand) {
      operator = value;
      resultDisplayed = false;
    }
    return;
  } 
  console.log(9);