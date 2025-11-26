let score = 0;
let time = 30;
let timer;
let moleTimer;

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const moles = document.querySelectorAll(".mole");

// You can add your sound files inside "sounds" folder
const popSound = new Audio("sounds/pop.wav");
const hitSound = new Audio("sounds/hit.wav");

function randomMole() {
    moles.forEach(m => m.classList.remove("up"));

    let random = moles[Math.floor(Math.random() * moles.length)];

    random.classList.add("up");
    popSound.play();

    setTimeout(() => random.classList.remove("up"), 700);
}

function startGame() {
    score = 0;
    time = 30;

    scoreEl.innerText = score;
    timeEl.innerText = time;

    startBtn.disabled = true;
    startBtn.innerText = "Game Running...";

    timer = setInterval(() => {
        time--;
        timeEl.innerText = time;
        if (time <= 0) endGame();
    }, 1000);

    moleTimer = setInterval(randomMole, 800);
}

function endGame() {
    clearInterval(timer);
    clearInterval(moleTimer);

    moles.forEach(m => m.classList.remove("up"));

    startBtn.disabled = false;
    startBtn.innerText = "Start Game";

    alert("Time's up!\nYour Score: " + score);
}

moles.forEach(mole => {
    mole.addEventListener("click", () => {
        if (mole.classList.contains("up")) {
            score++;
            scoreEl.innerText = score;
            hitSound.play();
            mole.classList.remove("up");
        }
    });
});

startBtn.addEventListener("click", startGame);
