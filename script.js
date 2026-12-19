/* =========================================================
   BIRTHDAY WEBSITE 2.0
========================================================= */


/* =========================================================
   /* 1. KONFIGURASI */
const CONFIG = {
    name: "Wafa",

    birthdayMessage: `Selamat ulang tahun, Wafa.

Di usia yang baru ini, semoga setiap langkahmu terasa lebih ringan, pikiranmu selalu tenang, dan hatimu dipenuhi hal-hal yang menenangkan.

Semoga semua yang sedang kamu perjuangkan menemukan jalannya dengan indah. Nikmati hari spesialmu dengan penuh rasa syukur.`,

    letterMessage: `Untukmu di hari yang istimewa ini,

Memasuki babak baru dalam hidup bukan hanya soal bertambahnya angka, tetapi tentang betapa jauhnya kamu telah bertumbuh dan bertahan sejauh ini.

Terima kasih sudah tetap menjadi pribadi yang hangat dan kuat. Semoga tahun ini membawa lebih banyak kabar baik, kesehatan, dan kebahagiaan yang sederhana namun bermakna.

Sekali lagi, selamat ulang tahun.`
};


/* =========================================================
   2. ELEMENT
========================================================= */

const pages =
    document.querySelectorAll(".page");

const startButton =
    document.getElementById("startButton");

const cakeDoneButton =
    document.getElementById("cakeDoneButton");

const ingredients =
    document.querySelectorAll(".ingredient");

const cake =
    document.querySelector(".cake");

const cakeText =
    document.getElementById("cakeText");

const candles =
    document.querySelectorAll(".big-candle");

const candleCounter =
    document.getElementById("candleCounter");

const blowButton =
    document.getElementById("blowButton");

const birthdayName =
    document.getElementById("birthdayName");

const finalName =
    document.getElementById("finalName");

const typingText =
    document.getElementById("typingText");

const letterText =
    document.getElementById("letterText");

const letterButton =
    document.getElementById("letterButton");

const envelope =
    document.getElementById("envelope");

const openLetterButton =
    document.getElementById("openLetterButton");

const galleryButton =
    document.getElementById("galleryButton");

const finalButton =
    document.getElementById("finalButton");

const celebrateButton =
    document.getElementById("celebrateButton");

const musicButton =
    document.getElementById("musicButton");

const music =
    document.getElementById("birthdayMusic");

const confettiContainer =
    document.getElementById("confetti");

const particlesContainer =
    document.getElementById("particles");


/* =========================================================
   3. STATE
========================================================= */

let selectedIngredients = [];

let litCandles = 0;

let musicPlaying = false;


/* =========================================================
   4. SET NAMA
========================================================= */

birthdayName.textContent =
    CONFIG.name;

finalName.textContent =
    CONFIG.name;


/* =========================================================
   5. PAGE NAVIGATION
========================================================= */

function showPage(pageId) {

    pages.forEach(page => {

        page.classList.remove("active");

    });


    const target =
        document.getElementById(pageId);

    target.classList.add("active");

}


/* =========================================================
   6. START WEBSITE
========================================================= */

startButton.addEventListener("click", () => {

    showPage("cakeSection");

    startMusic();

});


/* =========================================================
   7. MUSIC
========================================================= */

function startMusic() {

    music.play()
        .then(() => {

            musicPlaying = true;

            musicButton.textContent =
                "🔊";

        })
        .catch(() => {

            console.log(
                "Browser memblokir autoplay."
            );

        });

}


musicButton.addEventListener(
    "click",
    () => {

        if (musicPlaying) {

            music.pause();

            musicPlaying = false;

            musicButton.textContent =
                "🔇";

        } else {

            music.play();

            musicPlaying = true;

            musicButton.textContent =
                "🔊";

        }

    }
);


/* =========================================================
   8. INGREDIENTS
========================================================= */

ingredients.forEach(
    ingredient => {

        ingredient.addEventListener(
            "click",
            () => {

                const name =
                    ingredient.dataset.name;


                if (
                    selectedIngredients
                        .includes(name)
                ) {

                    return;

                }


                selectedIngredients.push(name);

                ingredient.classList.add(
                    "used"
                );


                /* Animasi */

                ingredient.animate(

                    [
                        {
                            transform:
                                "scale(1)"
                        },

                        {
                            transform:
                                "scale(1.2) translateY(-15px)"
                        },

                        {
                            transform:
                                "scale(.9)"
                        }

                    ],

                    {
                        duration: 500
                    }

                );


                cakeText.textContent =
                    `${name} berhasil ditambahkan! 🍰`;


                /* Semua bahan selesai */

                if (
                    selectedIngredients.length
                    === ingredients.length
                ) {

                    setTimeout(
                        finishCake,
                        600
                    );

                }

            }
        );

    }
);


/* =========================================================
   9. FINISH CAKE
========================================================= */

function finishCake() {

    cake.classList.add("ready");

    cakeText.textContent =
        "Semua bahan sudah digunakan! Kuenya jadi! 🎂";

    cakeDoneButton.classList.remove(
        "hidden"
    );

}


cakeDoneButton.addEventListener(
    "click",
    () => {

        showPage(
            "candleSection"
        );

    }
);


/* =========================================================
   10. CANDLES
========================================================= */

candles.forEach(
    candle => {

        candle.addEventListener(
            "click",
            () => {

                if (
                    candle.classList.contains(
                        "lit"
                    )
                ) {

                    return;

                }


                candle.classList.add(
                    "lit"
                );

                litCandles++;


                candleCounter.textContent =
                    `${litCandles} / 3 lilin menyala`;


                if (
                    litCandles === 3
                ) {

                    candleCounter.textContent =
                        "Semua lilin menyala! ✨";

                    blowButton.classList.remove(
                        "hidden"
                    );

                }

            }
        );

    }
);


/* =========================================================
   11. BLOW CANDLES
========================================================= */

blowButton.addEventListener(
    "click",
    () => {

        candles.forEach(
            candle => {

                candle.classList.remove(
                    "lit"
                );

            }
        );


        blowButton.classList.add(
            "hidden"
        );


        candleCounter.textContent =
            "✨ Make a wish... ✨";


        setTimeout(
            () => {

                showBirthday();

            },
            1200
        );

    }
);


/* =========================================================
   12. BIRTHDAY SCREEN
========================================================= */

function showBirthday() {

    showPage(
        "birthdaySection"
    );


    typingText.textContent = "";


    typeWriter(
        CONFIG.birthdayMessage,
        typingText,
        30
    );

}


/* =========================================================
   13. TYPEWRITER
========================================================= */

function typeWriter(
    text,
    element,
    speed
) {

    let index = 0;


    function write() {

        if (
            index < text.length
        ) {

            element.textContent +=
                text.charAt(index);

            index++;

            setTimeout(
                write,
                speed
            );

        }

    }


    write();

}


/* =========================================================
   14. LETTER PAGE
========================================================= */

letterButton.addEventListener(
    "click",
    () => {

        showPage(
            "letterSection"
        );

    }
);


/* =========================================================
   15. OPEN LETTER
========================================================= */

openLetterButton.addEventListener(
    "click",
    () => {

        envelope.classList.add(
            "open"
        );


        letterText.textContent =
            CONFIG.letterMessage;


        openLetterButton.classList.add(
            "hidden"
        );


        setTimeout(
            () => {

                galleryButton.classList.remove(
                    "hidden"
                );

            },
            900
        );

    }
);


/* =========================================================
   16. GALLERY
========================================================= */

galleryButton.addEventListener(
    "click",
    () => {

        showPage(
            "gallerySection"
        );

    }
);


/* =========================================================
   17. FINAL PAGE
========================================================= */

finalButton.addEventListener(
    "click",
    () => {

        showPage(
            "finalSection"
        );

    }
);


/* =========================================================
   18. FINAL CELEBRATION
========================================================= */

celebrateButton.addEventListener(
    "click",
    () => {

        createConfetti(250);

        celebrateButton.textContent =
            "🎉 HAPPY BIRTHDAY! 🎉";

    }
);


/* =========================================================
   19. CONFETTI
========================================================= */

function createConfetti(amount) {

    const colors = [
    "#f9d5e2", // Blush Pink
    "#e89eb8", // Dusty Rose
    "#e2c2b3", // Rose Gold
    "#c96f8d", // Deep Mauve
    "#ffffff"  // Pearl White
];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );


        confetti.classList.add(
            "confetti"
        );


        confetti.style.left =
            Math.random() * 100 + "%";


        confetti.style.background =
            colors[
                Math.floor(
                    Math.random()
                    * colors.length
                )
            ];


        confetti.style.width =
            Math.random() * 8 + 5
            + "px";


        confetti.style.height =
            Math.random() * 15 + 5
            + "px";


        confetti.style.animationDuration =
            Math.random() * 3 + 2
            + "s";


        confetti.style.animationDelay =
            Math.random()
            + "s";


        confettiContainer.appendChild(
            confetti
        );


        setTimeout(
            () => {

                confetti.remove();

            },
            6000
        );

    }

}


/* =========================================================
   20. BACKGROUND PARTICLES
========================================================= */

function createParticles() {

    for (
        let i = 0;
        i < 80;
        i++
    ) {

        const particle =
            document.createElement(
                "div"
            );


        particle.classList.add(
            "particle"
        );


        particle.style.left =
            Math.random() * 100
            + "%";


        particle.style.animationDuration =
            Math.random() * 5 + 5
            + "s";


        particle.style.animationDelay =
            Math.random() * 5
            + "s";


        particle.style.opacity =
            Math.random();


        particlesContainer.appendChild(
            particle
        );

    }

}


createParticles();


/* =========================================================
   21. MOUSE PARALLAX
========================================================= */

document.addEventListener(
    "mousemove",
    event => {

        const x =
            (event.clientX /
                window.innerWidth -
                0.5) * 10;

        const y =
            (event.clientY /
                window.innerHeight -
                0.5) * 10;


        document
            .querySelectorAll(
                ".gift, .birthday-cake, .big-heart"
            )
            .forEach(
                element => {

                    element.style.transform =
                        `translate(${x}px, ${y}px)`;

                }
            );

    }
);