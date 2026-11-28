const timerDisplay = document.getElementById("timerDisplay");
const startButton = document.getElementById("startButton");
const resetButton = document.getElementById("resetButton");

const timerText = timerDisplay.textContent;
const [minutes, seconds] = timerText.split(":").map(Number);

const timeLeft = minutes * 60 + seconds;

let interval;

const resetTimer = () => {
  clearInterval(interval);
  timerDisplay.textContent = "25:00";
};

startButton.addEventListener("click", () => {
  clearInterval(interval);
  const timerText = timerDisplay.textContent;
  const [minutes, seconds] = timerText.split(":").map(Number);
  let timeLeft = minutes * 60 + seconds;

  interval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      const newMinutes = Math.floor(timeLeft / 60);
      const newSeconds = timeLeft % 60;
      timerDisplay.textContent = `${newMinutes.toString().padStart(2, "0")}:${newSeconds.toString().padStart(2, "0")}`;
    } else {
      clearInterval(interval);
      alert("Time's up! Take a break.");
      timerDisplay.textContent = "05:00";
    }
  }, 1000);
});
resetButton.addEventListener("click", resetTimer);
