// Game sequences
let userSeq = [];
let gameSeq = [];

// Button colors
let btns = ["red", "blue", "green", "yellow"];

// Game variables
let started = false;
let level = 0;

// Heading
let h4 = document.querySelector("h4");

// Start Game
document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game Started");
        started = true;
        levelUp();
    }
});

// Flash for game button
function btnFlash(btn) {
    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

// Flash for user click
function userFlash(btn) {
    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

// Next Level
function levelUp() {

    // Clear user's sequence
    userSeq = [];

    level++;
    h4.innerText = `Level ${level}`;

    // Generate random color
    let randIndex = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIndex];

    // Save game sequence
    gameSeq.push(randColor);

    console.log("Game Sequence:", gameSeq);

    // Flash selected button
    let randBtn = document.querySelector(`#${randColor}`);
    btnFlash(randBtn);
}

// User clicks a button
function btnPress() {

    let btn = this;

    userFlash(btn);

    let userColor = btn.getAttribute("id");

    // Save user sequence
    userSeq.push(userColor);

    console.log("User Sequence:", userSeq);

    checkAns(userSeq.length - 1);
}

// Add click event to all buttons
let allBtns = document.querySelectorAll(".inner");

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Check answer
function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {

        console.log("Correct");

        // User completed the current level
        if (userSeq.length === gameSeq.length) {

            setTimeout(function () {
                levelUp();
            }, 1000);

        }

    } else {

        h4.innerHTML = `Game Over! Your score was <b>${level}</b><br>Press any key to restart.`;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);

        reset();
    }

}

// Reset Game
function reset() {

    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];

}