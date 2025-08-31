let countdownInterval;
let totalSeconds = 0;

const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const display = document.getElementById('display');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');

function updateDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startCountdown() {
    if (totalSeconds > 0) {
        countdownInterval = setInterval(() => {
            totalSeconds--;
            updateDisplay();
            if (totalSeconds <= 0) {
                clearInterval(countdownInterval);
                alert('Countdown finished!');
            }
        }, 1000);
    }
}

function stopCountdown() {
    clearInterval(countdownInterval);
}

function resetCountdown() {
    clearInterval(countdownInterval);
    totalSeconds = 0;
    updateDisplay();
}

startButton.addEventListener('click', () => {
    const minutes = parseInt(minutesInput.value) || 0;
    const seconds = parseInt(secondsInput.value) || 0;
    totalSeconds = minutes * 60 + seconds;
    updateDisplay();
    startCountdown();
});

stopButton.addEventListener('click', stopCountdown);

resetButton.addEventListener('click', resetCountdown);

// Initialize display
updateDisplay();