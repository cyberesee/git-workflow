// initializing variable for score
let score = 0;

// button
const display = document.getElementById('display');
const incerementBtn = document.querySelector('#increment');
const decerementBtn = document.querySelector('#decrement');
const resetBtn = document.querySelector('#reset');

// button function
incerementBtn.addEventListener('click', () => {
  score++;
  display.textContent = `Score: ${score}`;
});

decerementBtn.addEventListener('click', () => {
  score--;
  display.textContent = `Score: ${score}`;
});

resetBtn.addEventListener('click', () => {
  score = 0;
  display.textContent = `Score: ${score}`;
});

