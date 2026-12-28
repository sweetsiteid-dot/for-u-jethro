const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");

const heartsContainer = document.querySelector(".hearts");

/* =================================
   OPEN WEBSITE
================================= */

openBtn.addEventListener("click", async () => {

    // Play background music
    try {
        await music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } catch (error) {
        console.log("Music playback could not start:", error);
    }

    // Falling animation
    for (let i = 0; i < 80; i++) {

        const item = document.createElement("div");

        const icons = [
            "🤍",
            "✨",
            "⭐",
            "♡",
            "❄️"
        ];

        item.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize =
            (Math.random() * 20 + 20) + "px";

        item.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 4500);

    }

    // Opening transition
    setTimeout(() => {

        opening.style.transition = "opacity 1s ease";
        opening.style.opacity = "0";

        setTimeout(() => {

            opening.style.display = "none";

            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1800);

});


/* =================================
   MEMORY BUTTON
================================= */

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });

});


/* =================================
   MUSIC BUTTON
================================= */

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.innerHTML = "⏸ Pause Music";

        } catch (error) {

            console.log("Music playback failed:", error);

        }

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});


/* =================================
   AUTO SLIDER
================================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });

    if (!slides.length) return;

    slides[index].classList.add("active");

    if (dots[index]) {
        dots[index].classList.add("active");
    }

}

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

if (slides.length > 1) {

    setInterval(nextSlide, 3000);

}

// Initial slide
showSlide(0);


/* =================================
   FLOATING HEARTS
================================= */

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const icons = [
        "🤍",
        "♡",
        "♥",
        "✨"
    ];

    heart.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 20 + 18) + "px";

    heart.style.animationDuration =
        (Math.random() * 5 + 8) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);

}

// Generate floating hearts
setInterval(createHeart, 700);


/* =================================
   EXTRA SPARKLE EFFECT
================================= */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.classList.add("falling");

    sparkle.innerHTML = "✧";

    sparkle.style.left =
        Math.random() * 100 + "vw";

    sparkle.style.color = "#DCE8F7";

    sparkle.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    sparkle.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 7000);

}

// Sparkles appear occasionally
setInterval(createSparkle, 1800);


/* =================================
   INITIAL STATE
================================= */

if (music) {
    music.volume = 0.7;
}

if (musicBtn && music) {

    music.addEventListener("pause", () => {
        musicBtn.innerHTML = "🎵 Play Music";
    });

    music.addEventListener("play", () => {
        musicBtn.innerHTML = "⏸ Pause Music";
    });

}
