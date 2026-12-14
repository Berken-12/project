// Stap 4: Hide the cookie banner completely when accepted or closed
function acceptCookies() {
    document.getElementById("cookie-banner").style.display = "none";
}

// Stap 5: Update banner text, hide refuse button, and show the second refuse button
function refuseCookies() {
    document.getElementById("cookie-text").innerText = "Serieus? Het zijn gewoon koekjes.";
    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}

// Stap 6: Update banner text again, hide second refuse button, and change accept button to "Sluiten"
function refuseAgain() {
    document.getElementById("cookie-text").innerText = "Oke, dan eet ik ze zelf op.";
    document.getElementById("refuse-again-button").style.display = "none";
    document.getElementById("accept-button").innerText = "Sluiten";
}

// Bonus: Copy email address to clipboard and update button label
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

    // Bonus: Add extra school reminder on weekdays between 9:00 and 15:00
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 15) {
        greeting.innerHTML += "<br>Hé, zou jij nu niet in de les zitten? 📚";
    }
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

