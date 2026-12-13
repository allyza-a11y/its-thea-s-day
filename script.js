document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // SCREEN ELEMENTS
    // =========================================

    const homeScreen = document.getElementById("homeScreen");
    const cakeScreen = document.getElementById("cakeScreen");
    const galleryScreen = document.getElementById("galleryScreen");
    const reasonsScreen = document.getElementById("reasonsScreen");
    const letterScreen = document.getElementById("letterScreen");
    const jarsScreen = document.getElementById("jarsScreen");

    const allScreens = document.querySelectorAll(".screen");


    // =========================================
    // BUTTON ELEMENTS
    // =========================================

    const wishButton = document.getElementById("wishButton");

    const galleryButton = document.getElementById("galleryButton");
    const reasonsButton = document.getElementById("reasonsButton");
    const jarsButton = document.getElementById("jarsButton");

    const letterButton = document.getElementById("letterButton");
    const readMeUnlock = document.getElementById("readMeUnlock");


    // =========================================
    // BIRTHDAY ELEMENTS
    // =========================================

    const wishArea = document.getElementById("wish-area");
    const countdown = document.getElementById("countdown");
    const countdownNumber = document.getElementById("countdownNumber");

    const candleFlame = document.getElementById("candle-flame");

    const celebrationMessage =
        document.getElementById("celebrationMessage");

    const confettiContainer =
        document.getElementById("confettiContainer");

    const surpriseButtons =
        document.getElementById("surpriseButtons");


    // =========================================
    // MUSIC
    // =========================================

    const birthdayMusic = document.getElementById("birthdayMusic");


    // =========================================
    // READ ME VISIT TRACKER
    // =========================================

    const visitedSections = new Set();

    // Hide READ ME when the website loads.
    if (readMeUnlock) {
        readMeUnlock.hidden = true;
        readMeUnlock.classList.remove("unlocked");
    }


    // =========================================
    // READ ME UNLOCK FUNCTION
    // =========================================

    function checkReadMeUnlock() {

        const galleryVisited = visitedSections.has("gallery");
        const reasonsVisited = visitedSections.has("reasons");
        const jarsVisited = visitedSections.has("jars");

        const allSectionsVisited =
            galleryVisited &&
            reasonsVisited &&
            jarsVisited;

        console.log("Gallery visited:", galleryVisited);
        console.log("Reasons visited:", reasonsVisited);
        console.log("Jars visited:", jarsVisited);

        if (allSectionsVisited && readMeUnlock) {

            if (readMeUnlock.hidden) {

                readMeUnlock.hidden = false;

                requestAnimationFrame(function () {

                    readMeUnlock.classList.add("unlocked");

                });

                console.log("READ ME SUCCESSFULLY UNLOCKED!");

            }

        }

    }


    // =========================================
    // SCREEN NAVIGATION
    // =========================================

    function showScreen(targetScreen) {

        if (!targetScreen) {
            console.error("Screen not found!");
            return;
        }

        allScreens.forEach(function (screen) {
            screen.classList.remove("active");
        });

        targetScreen.classList.add("active");

        // Automatically record visited sections.
        if (targetScreen === galleryScreen) {
            visitedSections.add("gallery");
        }

        if (targetScreen === reasonsScreen) {
            visitedSections.add("reasons");
        }

        if (targetScreen === jarsScreen) {
            visitedSections.add("jars");
        }

        // Check if all three sections have been visited.
        checkReadMeUnlock();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // =========================================
    // GALLERY BUTTON
    // =========================================

    if (galleryButton) {

        galleryButton.addEventListener("click", function () {

            showScreen(galleryScreen);

        });

    }


    // =========================================
    // REASONS BUTTON
    // =========================================

    if (reasonsButton) {

        reasonsButton.addEventListener("click", function () {

            showScreen(reasonsScreen);

        });

    }


    // =========================================
    // JARS BUTTON
    // =========================================

    if (jarsButton) {

        jarsButton.addEventListener("click", function () {

            showScreen(jarsScreen);

        });

    }


    // =========================================
    // READ ME BUTTON
    // =========================================

    if (letterButton) {

        letterButton.addEventListener("click", function () {

            showScreen(letterScreen);

        });

    }


    // =========================================
    // BACK BUTTONS
    // =========================================

    const backButtons = document.querySelectorAll("[data-back]");

    backButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetID = button.getAttribute("data-back");

            const targetScreen =
                document.getElementById(targetID);

            showScreen(targetScreen);

        });

    });


    // =========================================
    // MAKE A WISH
    // =========================================

    let wishStarted = false;

    if (wishButton) {

        wishButton.addEventListener("click", function () {

            if (wishStarted) return;

            wishStarted = true;

            wishButton.disabled = true;

            if (wishArea) {
                wishArea.style.display = "none";
            }

            if (countdown) {
                countdown.classList.add("show");
            }

            let number = 5;

            if (countdownNumber) {
                countdownNumber.textContent = number;
            }

            const countdownTimer = setInterval(function () {

                number--;

                if (countdownNumber) {
                    countdownNumber.textContent = number;
                }

                if (number <= 0) {

                    clearInterval(countdownTimer);

                    if (candleFlame) {
                        candleFlame.classList.add("extinguished");
                    }

                    setTimeout(function () {

                        if (countdown) {
                            countdown.classList.remove("show");
                        }

                        if (celebrationMessage) {
                            celebrationMessage.classList.add("show");
                        }

                        createConfetti();

                        setTimeout(function () {

                            if (surpriseButtons) {
                                surpriseButtons.classList.add("revealed");
                            }

                        }, 1800);

                    }, 800);

                }

            }, 1000);

        });

    }


    // =========================================
    // CONFETTI CELEBRATION
    // =========================================

    function createConfetti() {

        if (!confettiContainer) return;

        confettiContainer.innerHTML = "";

        const colors = [
            "#f5dce3",
            "#d69baa",
            "#702d45",
            "#ffffff",
            "#e8b7c4",
            "#b76e83"
        ];

        for (let i = 0; i < 120; i++) {

            const confetti = document.createElement("span");

            confetti.classList.add("confetti");

            confetti.style.left = Math.random() * 100 + "%";

            confetti.style.animationDelay =
                Math.random() * 2 + "s";

            confetti.style.animationDuration =
                (Math.random() * 3 + 3) + "s";

            confetti.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            confettiContainer.appendChild(confetti);

        }

        setTimeout(function () {

            confettiContainer.innerHTML = "";

        }, 8000);

    }


    // =========================================
    // 18 THINGS I LOVE ABOUT YOU
    // =========================================

    const reasonItems =
        document.querySelectorAll(".reason-item");

    reasonItems.forEach(function (item) {

        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");

        item.setAttribute(
            "aria-label",
            "Click to reveal a reason"
        );

        function flipCard() {

            item.classList.toggle("flipped");

        }

        item.addEventListener("click", flipCard);

        item.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                flipCard();

            }

        });

    });


    // =========================================
    // 18 JARS OF WISHES
    // =========================================

    const wishJars =
        document.querySelectorAll(".wish-jar");

    const wishReveal =
        document.getElementById("wishReveal");

    const wishRevealNumber =
        document.getElementById("wishRevealNumber");

    const wishRevealText =
        document.getElementById("wishRevealText");

    const jarsOpenedCount =
        document.getElementById("jarsOpenedCount");

    const jarProgressFill =
        document.getElementById("jarProgressFill");

    const finalJarMessage =
        document.getElementById("finalJarMessage");

    const openedJars = new Set();


    wishJars.forEach(function (jar) {

        jar.addEventListener("click", function () {

            const jarNumber =
                jar.getAttribute("data-jar");

            const wishText =
                jar.getAttribute("data-wish");

            if (!jarNumber || !wishText) return;

            if (wishReveal) {
                wishReveal.hidden = false;
            }

            if (wishRevealNumber) {

                wishRevealNumber.textContent =
                    "WISH NUMBER " + jarNumber + " ♡";

            }

            if (wishRevealText) {
                wishRevealText.textContent = wishText;
            }

            jar.classList.add("opened");

            const status =
                jar.querySelector(".jar-status");

            if (status) {
                status.textContent = "OPENED ♡";
            }

            openedJars.add(jarNumber);

            const totalOpened = openedJars.size;

            if (jarsOpenedCount) {
                jarsOpenedCount.textContent = totalOpened;
            }

            const progress =
                (totalOpened / 18) * 100;

            if (jarProgressFill) {
                jarProgressFill.style.width = progress + "%";
            }

            if (totalOpened === 18) {

                if (finalJarMessage) {

                    finalJarMessage.hidden = false;

                    setTimeout(function () {

                        finalJarMessage.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    }, 300);

                }

            }

        });

    });


    // =========================================
    // INITIAL SCREEN
    // =========================================

    showScreen(homeScreen);


    // =========================================
    // CONSOLE CONFIRMATION
    // =========================================

    console.log("Thea's Birthday Website loaded successfully!");

    console.log(
        "Gallery button:",
        galleryButton ? "Connected" : "NOT FOUND"
    );

    console.log(
        "Reasons button:",
        reasonsButton ? "Connected" : "NOT FOUND"
    );

    console.log(
        "Jars button:",
        jarsButton ? "Connected" : "NOT FOUND"
    );

    console.log(
        "READ ME container:",
        readMeUnlock ? "Connected" : "NOT FOUND"
    );

    console.log(
        "READ ME button:",
        letterButton ? "Connected" : "NOT FOUND"
    );

});
