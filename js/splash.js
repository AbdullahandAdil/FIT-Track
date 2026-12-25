
document.addEventListener("DOMContentLoaded", () => {

    const brand = document.getElementById("brand");
    const logo = document.querySelector(".logo-container");
    const name = document.querySelector(".brand-name");
    const tagline = document.querySelector(".tagline");
    const loader = document.getElementById("loader");
    const splashScreen = document.getElementById("splashScreen");

    const progressFill = document.getElementById("progressFill");
    const progressPercent = document.getElementById("progressPercent");

    // 1. Logo entrance
    setTimeout(() => {
        logo.classList.add("logo-enter");
    }, 100);

    // 2. App name entrance
    setTimeout(() => {
        name.classList.add("text-enter");
    }, 350);

    // 3. Tagline entrance
    setTimeout(() => {
        tagline.classList.add("tagline-enter");
    }, 600);

    // 4. Branding moves upward
    setTimeout(() => {
        brand.classList.add("brand-move");
    }, 1350);

    // 5. Loading appears
    setTimeout(() => {
        loader.classList.add("loader-enter");
    }, 2050);

    // 6. Start 2-second progress
    setTimeout(() => {

        const duration = 2000;
        const startTime = performance.now();

        const updateProgress = (currentTime) => {

            const elapsed = currentTime - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );

            const percentage = Math.floor(progress * 100);

            progressFill.style.width = percentage + "%";
            progressPercent.textContent = percentage + "%";

            if (progress < 1) {
                requestAnimationFrame(updateProgress);
            } else {
                progressFill.style.width = "100%";
                progressPercent.textContent = "100%";
            }
        };

        requestAnimationFrame(updateProgress);

    }, 2450);

    // 7. Start cinematic transition with original exit
    setTimeout(() => {

        brand.classList.remove("brand-move");

        brand.classList.add("brand-exit");
        loader.classList.add("loader-exit");

        splashScreen.classList.add("cinematic-exit");

    }, 4450);

    // 8. Open Welcome Screen
    setTimeout(() => {

        window.location.href = "welcome.html";

    }, 5200);

});
