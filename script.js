
// YES BUTTON
yesBtn.addEventListener("click", function() {

    answerMessage.textContent = "I knew it! I love you too! ❤️";

    noBtn.style.display = "none";
    yesBtn.style.display = "none";

    startBtn.classList.remove("hidden");
});


// START BUTTON
startBtn.addEventListener("click", function() {

    opening.style.display = "none";
    letterScreen.classList.remove("hidden");

});

// NO BUTTON - RUN AWAY FROM CURSOR!

function moveNoButton(event) {
    const padding = 20;

    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    let x, y;
    let attempts = 0;

    do {
        x = padding + Math.random() * Math.max(0, maxX - padding);
        y = padding + Math.random() * Math.max(0, maxY - padding);
        attempts++;
    } while (
        event &&
        Math.hypot(
            x - event.clientX,
            y - event.clientY
        ) < 180 &&
        attempts < 100
    );

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.zIndex = "9999";
}

noBtn.addEventListener("pointerenter", moveNoButton);

noBtn.addEventListener("pointerdown", function(event) {
    event.preventDefault();
    moveNoButton(event);
});

noBtn.addEventListener("click", function(event) {
    event.preventDefault();
    event.stopPropagation();
});

