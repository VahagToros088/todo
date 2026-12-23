const GAME_SECONDS = 10;

const scoreText = document.querySelector("#score");
const timeText = document.querySelector("#time");
const bestText = document.querySelector("#best");
const resultText = document.querySelector("#result");
const ring = document.querySelector("#ring");
const clickButton = document.querySelector("#clickButton");
const startButton = document.querySelector("#startButton");

let count = 0;
let endTime = 0;
let timer;

// Կարդում ենք պահպանված ռեկորդը
let bestScore = Number(localStorage.getItem("clickBest")) || 0;
bestText.textContent = bestScore;

function showTime(seconds) {
  timeText.textContent = seconds.toFixed(1);
  const degrees = (seconds / GAME_SECONDS) * 360;
  ring.style.background = `conic-gradient(#22e4ff ${degrees}deg, #342b66 0)`;
}

function startGame() {
  count = 0;
  endTime = Date.now() + GAME_SECONDS * 1000;

  scoreText.textContent = count;
  resultText.textContent = "Սեղմի՛ր, որքան կարող ես արագ։";
  clickButton.disabled = false;
  startButton.disabled = true;
  showTime(GAME_SECONDS);

  timer = setInterval(updateTimer, 100);
}

function updateTimer() {
  const secondsLeft = Math.max(0, (endTime - Date.now()) / 1000);
  showTime(secondsLeft);

  if (secondsLeft === 0) {
    endGame();
  }
}

function getRating(score) {
  if (score <= 10) {
    return "Beginner 🌱";
  } else if (score <= 20) {
    return "Good 👍";
  } else if (score <= 30) {
    return "Excellent 🔥";
  } else {
    return "Legendary 👑";
  }
}

function endGame() {
  clearInterval(timer);
  clickButton.disabled = true;
  startButton.disabled = false;
  startButton.textContent = "Play Again";

  let message = `Արդյունք՝ ${count} միավոր — ${getRating(count)}`;

  if (count > bestScore) {
    bestScore = count;
    localStorage.setItem("clickBest", bestScore);
    bestText.textContent = bestScore;
    message += " Նոր ռեկորդ 🎉";
  }

  resultText.textContent = message;
}

clickButton.addEventListener("click", function () {
  if (Date.now() < endTime) {
    count++;
    scoreText.textContent = count;
  }
});

// Enter-ը սեղմած պահելը միավոր չի ավելացնում
clickButton.addEventListener("keydown", function (event) {
  if (event.repeat) {
    event.preventDefault();
  }
});

startButton.addEventListener("click", startGame);
