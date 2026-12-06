const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    if (display.value === '') return;
    // Evaluates basic arithmetic safely after validating allowed characters
    if (/^[0-9+\-*/.() ]+$/.test(display.value)) {
      const result = Function('"use strict";return (' + display.value + ')')();
      display.value = Number.isFinite(result) ? result : 'Error';
    } else {
      display.value = 'Error';
    }
  } catch {
    display.value = 'Error';
  }
}