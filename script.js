// Mobile menu
let menuOpen = false;
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

function toggleMenu() {
    if (!menu || !menuButton) return;
    if (menuOpen === false) {
        menu.classList.add("open");
        menuButton.innerText = "✕";
        menuOpen = true;
    } else {
        menu.classList.remove("open");
        menuButton.innerText = "☰";
        menuOpen = false;
    }
}

if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);
}

// Theme switch
let isDark = false;
let clickCount = 0;

function lightMode() {
    document.body.style.backgroundColor = "#f4f8f4";
    document.body.style.color = "#132A13";
    document.getElementById("main-title").innerHTML = "Goedemorgen! Welkom op mijn portfolio.";
}

function darkMode() {
    document.body.style.backgroundColor = "#132A13";
    document.body.style.color = "lawngreen";
    document.getElementById("main-title").innerHTML = "Welkom in gamer mode.";
}

function secretMode() {
    document.body.style.backgroundColor = "#3b1d5e";
    document.body.style.color = "#fdb927";
    document.getElementById("main-title").innerHTML = "Mamba Mode geactiveerd! 🏀";
}

function toggleTheme() {
    if (isDark === false) {
        darkMode();
        isDark = true;
        document.getElementById("theme-button").innerText = "Light";
    } else {
        lightMode();
        isDark = false;
        document.getElementById("theme-button").innerText = "Dark";
    }

    clickCount = clickCount + 1;
    let message = document.getElementById("theme-message");
    if (message) {
        if (clickCount >= 20) {
            message.innerText = "Oke, je zit vast als NPC. Disco mode geactiveerd.";
            document.body.style.backgroundColor = "#ff00cc";
        } else if (clickCount >= 10) {
            message.innerText = "Bro, kies gewoon.";
        }
    }
}

// Cookie banner
function acceptCookies() {
    document.getElementById("cookie-banner").style.display = "none";
}

function refuseCookies() {
    document.getElementById("cookie-text").innerText = "Serieus? Het zijn gewoon koekjes.";
    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}

function refuseAgain() {
    document.getElementById("cookie-text").innerText = "Oke, dan eet ik ze zelf op.";
    document.getElementById("refuse-again-button").style.display = "none";
    document.getElementById("accept-button").innerText = "Sluiten";
}

// Copy email
function copyEmail() {
    navigator.clipboard.writeText("berken@voorbeeld.nl");
    document.getElementById("copy-email-btn").innerText = "Gekopieerd!";
}

// Greeting based on time
let now = new Date();
let hour = now.getHours();
let day = now.getDay();
let time = now.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
let greeting = document.getElementById("greeting");

if (greeting) {
    if (hour < 6) {
        greeting.innerHTML = "Het is " + time + " — Nog wakker? 🌙";
    } else if (hour < 12) {
        greeting.innerHTML = "Het is " + time + " — Goedemorgen! ☀️";
    } else if (hour < 18) {
        greeting.innerHTML = "Het is " + time + " — Goedemiddag! 🕒";
    } else {
        greeting.innerHTML = "Het is " + time + " — Goedenavond! 🎮";
    }

    if (day >= 1 && day <= 5 && hour >= 9 && hour < 15) {
        greeting.innerHTML += "<br>Hé, zou jij nu niet in de les zitten? 📚";
    }
}

// Wrapped section
const cardDays = document.getElementById("card-days");
const cardGaming = document.getElementById("card-gaming");
const cardBasketball = document.getElementById("card-basketball");
const cardPizza = document.getElementById("card-pizza");

const answerDays = document.getElementById("answer-days");
const answerGaming = document.getElementById("answer-gaming");
const answerBasketball = document.getElementById("answer-basketball");
const answerPizza = document.getElementById("answer-pizza");
const wrappedComplete = document.getElementById("wrapped-complete");

if (cardDays !== null) {
    let birthYear = 2008;
    let year = new Date().getFullYear();
    let age = year - birthYear;

    answerDays.innerHTML = (age * 365) + " dagen";
    answerGaming.innerHTML = "± " + (age * 150) + " uur";
    answerBasketball.innerHTML = (age * 24) + " wedstrijden";
    answerPizza.innerHTML = (age * 18) + " pizza's";

    let openCount = 0;

    function checkDone() {
        if (openCount >= 4 && wrappedComplete) {
            wrappedComplete.innerText = "Dat was mijn leven in getallen!";
        }
    }

    function showAnswer(answerEl) {
        if (answerEl.style.display !== "block") {
            answerEl.style.display = "block";
            openCount++;
            checkDone();
        }
    }

    cardDays.addEventListener("click", () => showAnswer(answerDays));
    cardGaming.addEventListener("click", () => showAnswer(answerGaming));
    cardBasketball.addEventListener("click", () => showAnswer(answerBasketball));
    cardPizza.addEventListener("click", () => showAnswer(answerPizza));

    [cardDays, cardGaming, cardBasketball, cardPizza].forEach(card => {
        card.addEventListener("mouseover", () => card.style.transform = "scale(1.05)");
        card.addEventListener("mouseout", () => card.style.transform = "scale(1)");
    });
}

// Footer
let currentYear = new Date().getFullYear();
let myName = "Berken Canavar";
let totalShots = 14 * 25;
let totalSnacks = Math.round(8 * 1.5);
let footerText = document.getElementById("footer-text");

if (footerText) {
    footerText.innerHTML = "© " + currentYear + " " + myName + " · Gebouwd met " + totalShots + " basketbalworpen en " + totalSnacks + " snacks";
}