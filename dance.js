const DANCE_SECONDS = 5 * 60;
const countdown = document.querySelector("#countdown");
const goAwayButton = document.querySelector("#go-away");
let remainingSeconds = DANCE_SECONDS;

function renderCountdown() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = String(remainingSeconds % 60).padStart(2, "0");
  countdown.textContent = `${minutes}:${seconds}`;
}

renderCountdown();

const timer = window.setInterval(() => {
  remainingSeconds -= 1;
  renderCountdown();

  if (remainingSeconds <= 0) {
    window.clearInterval(timer);
    window.close();
  }
}, 1000);

goAwayButton.addEventListener("click", () => {
  window.clearInterval(timer);
  window.close();
});
