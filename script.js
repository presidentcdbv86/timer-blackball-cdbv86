let mainTime = 45;
let extTime = 45;
let remaining = mainTime;
let isRunning = false;
let timer;

const timerElement = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const extP1Btn = document.getElementById('extP1Btn');
const extP2Btn = document.getElementById('extP2Btn');
const extP1Text = document.getElementById('extP1Text');
const extP2Text = document.getElementById('extP2Text');
const bipSound = document.getElementById('bipSound');

function updateDisplay(seconds) {
  timerElement.textContent = seconds;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timer = setInterval(() => {
    remaining--;
    if (remaining === 20) {
      bipSound.play();
    }
    updateDisplay(remaining);
    if (remaining <= 0) {
      clearInterval(timer);
      isRunning = false;
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  remaining = mainTime;
  updateDisplay(remaining);
  isRunning = false;

  extP1Btn.disabled = false;
  extP2Btn.disabled = false;
  extP1Text.textContent = "";
  extP2Text.textContent = "";
}

function addExtension(player) {
  remaining += extTime;
  updateDisplay(remaining);
  if (player === 1) {
    extP1Btn.disabled = true;
    extP1Text.textContent = "Extension utilisée ✅";
  } else {
    extP2Btn.disabled = true;
    extP2Text.textContent = "Extension utilisée ✅";
  }
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
extP1Btn.addEventListener('click', () => addExtension(1));
extP2Btn.addEventListener('click', () => addExtension(2));

updateDisplay(mainTime);