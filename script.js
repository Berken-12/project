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