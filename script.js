// State variable to track whether the mobile menu is currently open
let menuOpen = false;

// Select menu elements and attach click event listener
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

// Toggle mobile menu open/closed state and switch button icon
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

// Close mobile menu when a navigation link is clicked
if (menu) {
    const menuLinks = menu.querySelectorAll("a");
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            if (menuButton) {
                menuButton.innerText = "☰";
            }
            menuOpen = false;
        });
    });
}

// State variables to track current theme and total button clicks
let isDark = false;
let clickCount = 0;

// Activate light mode with bright background and readable dark text
function lightMode() {
    document.body.style.backgroundColor = "#f4f8f4";
    document.body.style.color = "#132A13";
    document.getElementById("main-title").innerHTML = "Goedemorgen! Welkom op mijn portfolio.";
    document.getElementById("main-title").style.color = "#1b5e20";

    // Make sure cards and paragraphs remain clearly readable in light mode
    let cards = document.querySelectorAll(".hero, .hero5");
    cards.forEach(card => {
        card.style.backgroundColor = "#ffffff";
        card.style.color = "#132A13";
    });
}

// Activate dark mode with dark green/black gamer styling
function darkMode() {
    document.body.style.backgroundColor = "#132A13";
    document.body.style.color = "lawngreen";
    document.getElementById("main-title").innerHTML = "Welkom in gamer mode.";
    document.getElementById("main-title").style.color = "forestgreen";

    // Restore dark card backgrounds
    let cards = document.querySelectorAll(".hero, .hero5");
    cards.forEach(card => {
        card.style.backgroundColor = "#000000";
        card.style.color = "lawngreen";
    });
}

// Activate a secret basketball-inspired purple and gold theme
function secretMode() {
    document.body.style.backgroundColor = "#3b1d5e";
    document.body.style.color = "#fdb927";
    document.getElementById("main-title").innerHTML = "Mamba Mode geactiveerd! 🏀";
    document.getElementById("main-title").style.color = "#fdb927";

    let cards = document.querySelectorAll(".hero, .hero5");
    cards.forEach(card => {
        card.style.backgroundColor = "#240f3d";
        card.style.color = "#fdb927";
    });
}

// Toggle between light and dark mode and respond to impatient clicking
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

    // Increase the click counter by 1 on every click
    clickCount = clickCount + 1;

    // Check highest threshold first so 20+ clicks isn't blocked by the >= 10 check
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

// Hide the cookie banner completely when accepted or closed
function acceptCookies() {
    document.getElementById("cookie-banner").style.display = "none";
}

// Update banner text, hide refuse button, and show the second refuse button
function refuseCookies() {
    document.getElementById("cookie-text").innerText = "Serieus? Het zijn gewoon koekjes.";
    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}

// Update banner text again, hide second refuse button, and change accept button to "Sluiten"
function refuseAgain() {
    document.getElementById("cookie-text").innerText = "Oke, dan eet ik ze zelf op.";
    document.getElementById("refuse-again-button").style.display = "none";
    document.getElementById("accept-button").innerText = "Sluiten";
}

// Copy email address to clipboard and update button label
function copyEmail() {
    const email = "berken@voorbeeld.nl";
    navigator.clipboard.writeText(email);
    document.getElementById("copy-email-btn").innerText = "Gekopieerd!";
}

// Get current hour, day, and formatted time to display a time-based greeting and background color
let now = new Date();
let hour = now.getHours();
let day = now.getDay();
let time = now.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });

let greeting = document.getElementById("greeting");
let greetingBox = document.getElementById("greeting-box");

if (greeting && greetingBox) {
    if (hour < 6) {
        greeting.innerHTML = "Het is " + time + " — Nog wakker? Nog een potje gamen zeker? 🌙";
        greetingBox.style.backgroundColor = "#060d1f";
    } else if (hour < 12) {
        greeting.innerHTML = "Het is " + time + " — Goedemorgen! Al ontbeten of meteen naar de les gerend? ☀️";
        greetingBox.style.backgroundColor = "#1b3b1b";
    } else if (hour < 18) {
        greeting.innerHTML = "Het is " + time + " — Goedemiddag! Pauze of nog even doorknallen? 🕒";
        greetingBox.style.backgroundColor = "#0f2e18";
    } else {
        greeting.innerHTML = "Het is " + time + " — Goedenavond! Tijd voor een potje gamen of de sportschool? 🎮";
        greetingBox.style.backgroundColor = "#161029";
    }

    // Add extra school reminder on weekdays between 9:00 and 15:00
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 15) {
        greeting.innerHTML += "<br>Hé, zou jij nu niet in de les zitten? 📚";
    }
}

// Wrapped section: select cards and answer elements
const cardDays = document.getElementById("card-days");
const cardGaming = document.getElementById("card-gaming");
const cardBasketball = document.getElementById("card-basketball");
const cardPizza = document.getElementById("card-pizza");

const answerDays = document.getElementById("answer-days");
const answerGaming = document.getElementById("answer-gaming");
const answerBasketball = document.getElementById("answer-basketball");
const answerPizza = document.getElementById("answer-pizza");
const wrappedComplete = document.getElementById("wrapped-complete");

if (cardDays !== null && cardGaming !== null && cardBasketball !== null && cardPizza !== null) {
    // Calculate age and four life statistics based on birth year and current year
    let birthYear = 2008;
    let currentWrappedYear = new Date().getFullYear();
    let ageInYears = currentWrappedYear - birthYear;

    let ageInDays = ageInYears * 365;
    let gamingHours = ageInYears * 150;
    let basketballGames = ageInYears * 24;
    let pizzasEaten = ageInYears * 18;

    // Populate each hidden answer element with its calculated value
    answerDays.innerHTML = ageInDays.toLocaleString("nl-NL") + " dagen";
    answerGaming.innerHTML = "± " + gamingHours.toLocaleString("nl-NL") + " uur";
    answerBasketball.innerHTML = basketballGames.toLocaleString("nl-NL") + " wedstrijden";
    answerPizza.innerHTML = pizzasEaten.toLocaleString("nl-NL") + " pizza's";

    // Track opened cards so the final summary message appears once all 4 are revealed
    let openedDays = false;
    let openedGaming = false;
    let openedBasketball = false;
    let openedPizza = false;

    // Check if all four cards have been opened and show the closing text
    function checkAllOpened() {
        if (openedDays && openedGaming && openedBasketball && openedPizza && wrappedComplete) {
            wrappedComplete.innerText = "Dat was mijn leven in getallen!";
        }
    }

    // Reveal the total days lived on click
    function showDays() {
        answerDays.style.display = "block";
        openedDays = true;
        checkAllOpened();
    }

    // Reveal total gaming hours on click
    function showGaming() {
        answerGaming.style.display = "block";
        openedGaming = true;
        checkAllOpened();
    }

    // Reveal total basketball games played on click
    function showBasketball() {
        answerBasketball.style.display = "block";
        openedBasketball = true;
        checkAllOpened();
    }

    // Reveal total pizzas eaten on click
    function showPizza() {
        answerPizza.style.display = "block";
        openedPizza = true;
        checkAllOpened();
    }

    // Scale card slightly up when hovered and reset on mouse leave
    function handleMouseOver(event) {
        event.currentTarget.style.transform = "scale(1.05)";
    }

    function handleMouseOut(event) {
        event.currentTarget.style.transform = "scale(1)";
    }

    // Attach click and hover event listeners to all four cards
    cardDays.addEventListener("click", showDays);
    cardGaming.addEventListener("click", showGaming);
    cardBasketball.addEventListener("click", showBasketball);
    cardPizza.addEventListener("click", showPizza);

    const wrappedCards = [cardDays, cardGaming, cardBasketball, cardPizza];
    wrappedCards.forEach(card => {
        card.addEventListener("mouseover", handleMouseOver);
        card.addEventListener("mouseout", handleMouseOut);
    });
}

// Get the current year
let currentYear = new Date().getFullYear();

// Set portfolio owner name
let myName = "Berken Canavar";

// Calculate total basketball shots and snacks while building the portfolio
let trainingDays = 14;
let shotsPerDay = 25;
let totalShots = trainingDays * shotsPerDay;

let snackSessions = 8;
let snacksPerSession = 1.5;
let totalSnacks = Math.round(snackSessions * snacksPerSession);

// Insert the full footer sentence into the #footer-text element
let footerText = document.getElementById("footer-text");
if (footerText) {
    footerText.innerHTML = "© " + currentYear + " " + myName + " · Gebouwd met " + totalShots + " basketbalworpen en " + totalSnacks + " snacks";
}