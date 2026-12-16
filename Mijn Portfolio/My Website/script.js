// JavaScript voor alle pagina's van mijn portfolio.

// 1. Cookie-popup (Sprint 2) en onthouden van toestemming (Sprint 4).
function getCookie(name) {
    const prefix = name + "=";
    const cookies = document.cookie.split(";");
    for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.startsWith(prefix)) return cookie.substring(prefix.length);
    }
    return null;
}

if (getCookie("portfolioCookiesAccepted") !== "true") {
    alert("Deze website gebruikt cookies. Klik op OK om deze melding te accepteren.");
    document.cookie = "portfolioCookiesAccepted=true; max-age=2592000; path=/; SameSite=Lax";
    console.log("De gebruiker heeft de cookie-popup geaccepteerd.");
} else {
    console.log("De gebruiker had de cookie-popup eerder geaccepteerd.");
}

// 2. Light/dark mode (Sprint 2; CSS variables als extra).
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
    const savedTheme = localStorage.getItem("portfolioTheme");
    if (savedTheme === "dark") document.body.classList.add("dark-mode");
    updateThemeButton();

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
        localStorage.setItem("portfolioTheme", theme);
        updateThemeButton();
        console.log("De gebruiker heeft de weergave gewijzigd naar " + theme + " mode.");
    });
}

function updateThemeButton() {
    if (!themeToggle) return;
    themeToggle.textContent = document.body.classList.contains("dark-mode")
        ? "☀️ Lichte modus"
        : "🌙 Donkere modus";
}

// 3. Hamburger menu voor mobiele schermen (Sprint 3).
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = siteNav.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Menu sluiten" : "Menu openen");
        console.log("De gebruiker heeft het navigatiemenu " + (isOpen ? "geopend." : "gesloten."));
    });
}

// 4. Begroeting op basis van de lokale tijd van de bezoeker (Sprint 3).
const welcomeGreeting = document.getElementById("welcomeGreeting");
if (welcomeGreeting) {
    const hour = new Date().getHours();
    let greeting;
    if (hour >= 6 && hour < 12) greeting = "Goedemorgen!";
    else if (hour >= 12 && hour < 18) greeting = "Goedemiddag!";
    else if (hour >= 18) greeting = "Goedenavond!";
    else greeting = "Goedenacht!";
    welcomeGreeting.textContent = greeting + " Welkom op mijn portfolio";
}

// 5. Log wanneer een bezoeker over een afbeelding beweegt (Sprint 2).
document.querySelectorAll("img").forEach(function (image) {
    image.addEventListener("mouseenter", function () {
        console.log("De gebruiker beweegt met de muis over een afbeelding.");
    });
});

// Log navigatieklikken (Sprint 2).
document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("De gebruiker klikt op de navigatielink: " + link.textContent);
    });
});

// 6. Countdown (Sprint 4).
// VERANDER DE DATUM HIER naar de echte inleverdatum van jouw docent.
const deadline = new Date("2026-12-18T23:59:59").getTime(); // VOORBEELDDATUM!
const countdown = document.getElementById("countdown");
if (countdown) {
    function updateCountdown() {
        const now = Date.now();
        const distance = deadline - now;
        if (Number.isNaN(deadline)) {
            countdown.textContent = "Stel eerst de juiste deadline in script.js in.";
            return;
        }
        if (distance <= 0) {
            countdown.textContent = "De deadline is verstreken!";
            return;
        }
        const days = Math.floor(distance / 86400000);
        const hours = Math.floor((distance % 86400000) / 3600000);
        const minutes = Math.floor((distance % 3600000) / 60000);
        const seconds = Math.floor((distance % 60000) / 1000);
        countdown.textContent = `${days} dagen, ${hours} uur, ${minutes} minuten en ${seconds} seconden`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
}
