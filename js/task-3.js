'use strict';
const input = document.querySelector('#name-input');
const output = document.querySelector('#name-output');
input.addEventListener('input', handleInput);
function handleInput(event) {
  const cleanedValue = event.target.value.trim();
  if (cleanedValue === '') {
    output.textContent = 'Anonymous';
  } else {
    output.textContent = cleanedValue;
  }
}
