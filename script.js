// ======================================
// ======================================
// MA'AM KC APPRECIATION WEBSITE
// ======================================

const $ = id => document.getElementById(id);

const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    $(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ======================================
// FLOATING PARTICLES
// ======================================

const particleContainer = $("particles");

const particleSymbols = [
    "✦", "✧", "♡", "❀", "·", "✦"
];

for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent =
        particleSymbols[
            Math.floor(Math.random() * particleSymbols.length)
        ];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (8 + Math.random() * 13) + "s";

    particle.style.animationDelay =
        (Math.random() * 15) + "s";

    particle.style.fontSize =
        (9 + Math.random() * 17) + "px";

    particleContainer.appendChild(particle);
}


// ======================================
// ENVELOPE OPENING
// ======================================

const envelope = $("envelope");
const openButton = $("openButton");

let envelopeOpened = false;

openButton.addEventListener("click", () => {

    if (envelopeOpened) return;

    envelopeOpened = true;

    envelope.classList.add("open");

    openButton.style.opacity = "0";
    openButton.style.transform = "translateY(15px)";

    setTimeout(() => {
        showScreen("letterScreen");
        startTyping();
    }, 1400);

});


// ======================================
// TYPEWRITER LETTER
// ======================================

const letter = `I just want to take a moment to thank you for being such a considerate and understanding teacher.

Thank you for always being calm and patient with us, even during times when things get difficult or when we don't understand something right away. I genuinely appreciate how you never make us feel bad for learning at our own pace.

What I appreciate most is that you don't just teach us because it's your responsibility, but because you genuinely want us to learn and understand. That kind of dedication and patience doesn't go unnoticed.

I hope you know how much your kindness and understanding mean to me. Sometimes, the smallest things a teacher does can leave the biggest impression on a student, and I think that's something you've done.

Thank you for making learning feel a little less stressful and for being someone who teaches with patience and understanding.

Please continue being the wonderful teacher that you are. You deserve the same kindness and appreciation that you give to your students.`;

let typingInterval;

function startTyping() {

    clearInterval(typingInterval);

    const textElement = $("letterText");

    textElement.textContent = "";

    let index = 0;

    typingInterval = setInterval(() => {

        textElement.textContent += letter[index];

        index++;

        if (index >= letter.length) {
            clearInterval(typingInterval);
        }

    }, 22);

}

$("replayButton").addEventListener("click", () => {

    startTyping();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// APPRECIATION BOOK
// ======================================

const pages = [

    {
        title: "Your patience",
        message: "Thank you for staying calm and patient with us, even when things don't always go as planned. Your understanding makes it easier for us to learn without feeling pressured."
    },

    {
        title: "Your kindness",
        message: "Thank you for being considerate. The way you treat your students matters, and your kindness makes the classroom feel like a more comfortable place to learn."
    },

    {
        title: "Your dedication",
        message: "Thank you for genuinely wanting us to understand what you teach. It means a lot to have someone who doesn't just finish a lesson, but actually wants their students to learn."
    }

];

let currentPage = 0;

function updateBook() {

    const page = pages[currentPage];

    $("bookNumber").textContent =
        "0" + (currentPage + 1) + " — 03";

    $("bookTitle").textContent = page.title;

    $("bookMessage").textContent = page.message;

    $("pageIndicator").textContent =
        (currentPage + 1) + " / 3";

    $("prevPage").disabled = currentPage === 0;

    $("nextPage").disabled = currentPage === 2;

    const content = $("bookContent");

    content.style.opacity = "0";

    setTimeout(() => {
        content.style.opacity = "1";
    }, 100);

}

$("bookContent").style.transition = "opacity .3s";

$("prevPage").addEventListener("click", () => {

    if (currentPage > 0) {
        currentPage--;
        updateBook();
    }

});

$("nextPage").addEventListener("click", () => {

    if (currentPage < pages.length - 1) {
        currentPage++;
        updateBook();
    }

});

updateBook();


// ======================================
// SECRET NOTES
// ======================================
const secrets = [

    "I hope you know that your patience does not go unnoticed. Even when we don't say it out loud, we appreciate the way you understand us.",

    "Thank you for making room for mistakes and questions. Sometimes, knowing that a teacher is willing to understand makes a student more confident to try.",

    "I hope you receive the same kindness that you give to others. You deserve appreciation, not just today, but every day."

];

let discovered = [];

const secretCards =
    document.querySelectorAll(".secret-card");

secretCards.forEach(card => {

    card.addEventListener("click", () => {

        const index = Number(card.dataset.secret);

        $("secretText").textContent = secrets[index];

        $("secretMessage").classList.add("show"); 
card.classList.add("opened");

        if (!discovered.includes(index)) {
            discovered.push(index);
        }

        $("secretProgress").textContent =
            discovered.length + " of 3 notes discovered";

        if (discovered.length === 3) {
            $("toFinal").disabled = false;
            $("toFinal").textContent =
                "You've found them all! See the final page ↓";
        }

    });

});

$("closeSecret").addEventListener("click", () => {

    $("secretMessage").classList.remove("show");

});
// ======================================
// PAGE NAVIGATION
// ======================================

$("toBook").addEventListener("click", () => {
    showScreen("bookScreen");
});

$("toSecrets").addEventListener("click", () => {
    showScreen("secretScreen");
});

$("toFinal").addEventListener("click", () => {

    if (discovered.length === 3) {
        showScreen("finalScreen");
    }

});


// ======================================
// RESTART EXPERIENCE
// ======================================

$("restartButton").addEventListener("click", () => {

    envelopeOpened = false;

    envelope.classList.remove("open");

    openButton.style.opacity = "1";
    openButton.style.transform = "translateY(0)";
    openButton.style.pointerEvents = "auto";

    discovered = [];

    secretCards.forEach(card => {
        card.classList.remove("opened");
    });

    $("secretMessage").classList.remove("show");

    $("secretProgress").textContent =
        "0 of 3 notes discovered";

    $("toFinal").disabled = true;

    $("toFinal").textContent =
        "Continue to the final page ↓";

    currentPage = 0;
    updateBook();

    clearInterval(typingInterval);

    $("letterText").textContent = "";

    showScreen("intro");

});