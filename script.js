
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

// Display stopwatch time
function updateDisplay() {
    let time = elapsedTime;

    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);
    let milliseconds = Math.floor((time % 1000) / 10);

    display.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0");
}

// Start Stopwatch
function start() {
    if (timerInterval !== null) return;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(function () {
        elapsedTime = Date.now() - startTime;
        updateDisplay();
    }, 10);
}

// Pause Stopwatch
function pause() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Reset Stopwatch
function reset() {
    pause();

    elapsedTime = 0;
    lapCount = 0;

    updateDisplay();
    lapList.innerHTML = "";
}

// Record Lap Time
function lap() {
    if (timerInterval === null) return;

    lapCount++;

    const li = document.createElement("li");

    li.innerHTML =
        "<span>Lap " + lapCount + "</span>" +
        "<span>" + display.textContent + "</span>";

    lapList.prepend(li);
}

updateDisplay();
