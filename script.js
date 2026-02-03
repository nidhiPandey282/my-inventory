const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const music = document.getElementById("bgMusic");
const petalsContainer = document.querySelector(".petals");

let petalsInterval = null;

// YES click → play music + hearts + lyrics animation
yesBtn.addEventListener("click", () => {

    music.play();

    // Stop duplicate heart rain
    if (!petalsInterval) {
        petalsInterval = startPetals();
    }

    playLyrics();
});

// NO button moves inside card (mobile safe)
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

function moveNoButton() {

    const container = document.querySelector(".container");
    const rect = container.getBoundingClientRect();

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = rect.width - btnWidth;
    const maxY = rect.height - btnHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

// ❤️ Falling Hearts Generator
function startPetals() {

    return setInterval(() => {

        const heart = document.createElement("span");

        heart.textContent = "❤️";

        // Random horizontal start
        heart.style.left = Math.random() * 100 + "vw";

        // Random size
        const size = Math.random() * 20 + 20;
        heart.style.fontSize = size + "px";

        // Random speed
        const duration = Math.random() * 4 + 5;
        heart.style.animationDuration = duration + "s";

        petalsContainer.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 250);
}

// 🎵 Lyrics typing animation with spacing
function playLyrics() {

    const lines = [
        "💖 You are my sunshine, my only love",
        "✨ My heart beats only for you",
        "🌹 Every moment feels magical with you 🧸",
        "😍 I promise,I am always with you 💋",
        "❤️ I Love You Baby ❤️"
    ];

    let lineIndex = 0;
    message.innerHTML = "";

    function typeLine() {

        let charIndex = 0;
        const currentLine = lines[lineIndex];

        const typingInterval = setInterval(() => {

            message.innerHTML += currentLine.charAt(charIndex);
            charIndex++;

            if (charIndex === currentLine.length) {

                clearInterval(typingInterval);

                // 👇 double line break = space
                message.innerHTML += "<br><br>";

                lineIndex++;

                if (lineIndex < lines.length) {
                    setTimeout(typeLine, 1200);
                }
            }

        }, 60);
    }

    typeLine();
}
