
//cookie clicker
const button = document.getElementById('cookie');
const counter = document.getElementById('counter');
let counterVal = 0;
let upgrade = 1;

button.addEventListener("click", increaseCounter);

function increaseCounter() {
    counterVal = counterVal + upgrade;
    counter.innerText = counterVal;
}

//upgrade click
const clickUpgrade = document.getElementById('upgradeClick');

clickUpgrade.addEventListener("click", upgradeClick);

function upgradeClick() {
    if (counterVal >= 100) {
        upgrade++;
        counterVal = counterVal - 100;
        counter.innerText = counterVal;
    }
    else {
        alert('Not enough cookies!');
    }
}

//extra clicker
const extraClicker = document.getElementById('extraClicker');

extraClicker.addEventListener("click", addClicker);
let autoClicker = 0;

function addClicker() {
    if (counterVal >= 250) {
        autoClicker++;

        counterVal = counterVal - 250;
        counter.innerText = counterVal;
    }
    else {
        alert('Not enough cookies!');
    }
}

setInterval(
    () => {
        counterVal = counterVal + autoClicker;
        counter.innerText = counterVal;
    }, 500);

//clicker 2.0
const clicker2 = document.getElementById('clicker2');

clicker2.addEventListener("click", addClicker2);
let autoClicker2 = 0;

function addClicker2() {
    if (counterVal >= 1000) {
        autoClicker2++;

        counterVal = counterVal - 1000;
        counter.innerText = counterVal;
    }
    else {
        alert('Not enough cookies!');
    }
}

setInterval(
    () => {
        counterVal = counterVal + autoClicker2;
        counter.innerText = counterVal;
    }, 250);

