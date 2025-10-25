const introPage = document.getElementById("intro-page");
const gamePage = document.getElementById("game-page");
const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const wordDisplay = document.getElementById("word-display");
const buttons = document.querySelectorAll(".color-btn");
const scoreEl = document.getElementById("score");
const timeLeftEl = document.getElementById("time-left");

const colors = ["red", "blue", "green", "yellow"];
let score = 0;
let timer;
let timePerRound = 5;
let timeLeft = 5;

function showPage(pageToShow) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  pageToShow.classList.add("active");
}

function setDifficulty() {
  if (score >= 15) timePerRound = 3;
  else if (score >= 5) timePerRound = 4;
  else timePerRound = 5;
}

function newRound() {
  clearInterval(timer);
  setDifficulty();

  const word = colors[Math.floor(Math.random() * colors.length)];
  const color = colors[Math.floor(Math.random() * colors.length)];

  wordDisplay.textContent = word.toUpperCase();
  wordDisplay.style.color = color;
  wordDisplay.dataset.correct = color;

  timeLeft = timePerRound;
  timeLeftEl.textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("⏰ Time's up! Final Score: " + score);
      resetGame();
    }
  }, 1000);
}

function handleChoice(chosen) {
  const correct = wordDisplay.dataset.correct;

  if (chosen === correct) {
    score++;
    scoreEl.textContent = score;
    newRound();
  } else {
    alert("❌ Wrong! Final Score: " + score);
    resetGame();
  }
}

function resetGame() {
  clearInterval(timer);
  score = 0;
  scoreEl.textContent = 0;
  timeLeftEl.textContent = 5;
  showPage(introPage);
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => handleChoice(btn.dataset.color));
});

startBtn.addEventListener("click", () => {
  score = 0;
  scoreEl.textContent = score;
  newRound();
  showPage(gamePage);
});

backBtn.addEventListener("click", resetGame);

showPage(introPage);
