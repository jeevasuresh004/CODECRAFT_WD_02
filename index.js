const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let hours = 0, minutes = 0, seconds = 0;
let timerInterval = null;

// Format time to always show 2 digits
function formatTime(num) {
  return String(num).padStart(2, "0");
}

function updateDisplay() {
  display.textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

// Start stopwatch
startBtn.addEventListener("click", () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000);

  startBtn.disabled = true;
  stopBtn.disabled = false;
  resetBtn.disabled = false;
});

// Stop stopwatch
stopBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
});

// Reset stopwatch
resetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay();
  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = true;
});