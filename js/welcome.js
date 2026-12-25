
const slides = Array.from(document.querySelectorAll(".slide"));
const indicators = Array.from(document.querySelectorAll(".indicator"));

const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const loginBtn = document.getElementById("loginBtn");
const toast = document.getElementById("toast");
const onboarding = document.getElementById("onboarding");

let currentSlide = 0;
let isTransitioning = false;
let transitionTimer;
let toastTimer;

const TRANSITION_DURATION = 680;

/* ANIMATION CLASS NAMES */

const animationClasses = [
    "enter-from-right",
    "exit-to-left",
    "enter-from-left",
    "exit-to-right"
];

/* UPDATE INDICATORS AND BUTTON */

function updateControls() {
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle(
            "active",
            index === currentSlide
        );
    });

    if (currentSlide === slides.length - 1) {
        nextBtn.innerHTML = 'GET STARTED <span>→</span>';
        skipBtn.style.visibility = "hidden";
    } else {
        nextBtn.innerHTML = 'CONTINUE <span>→</span>';
        skipBtn.style.visibility = "visible";
    }
}

/* REMOVE TRANSITION CLASSES */

function clearAnimationClasses(slide) {
    slide.classList.remove(...animationClasses);
}

/* FINISH TRANSITION */

function finishTransition(oldSlide, newSlide) {
    clearTimeout(transitionTimer);

    clearAnimationClasses(oldSlide);
    clearAnimationClasses(newSlide);

    oldSlide.classList.remove("active");
    newSlide.classList.add("active");

    isTransitioning = false;
}

/* MAIN SLIDE TRANSITION */

function showSlide(index, direction = 1) {
    if (isTransitioning) return;

    const targetIndex = Math.max(
        0,
        Math.min(index, slides.length - 1)
    );

    if (targetIndex === currentSlide) return;

    const oldSlide = slides[currentSlide];
    const newSlide = slides[targetIndex];

    if (!oldSlide || !newSlide) return;

    isTransitioning = true;

    clearAnimationClasses(oldSlide);
    clearAnimationClasses(newSlide);

    /*
       Keep the old slide visible.
       Activate the new slide before animation.
    */

    newSlide.classList.add("active");

    /*
       Force browser to apply the initial state
       before starting the slide animations.
    */

    void newSlide.offsetWidth;
    void oldSlide.offsetWidth;

    if (direction > 0) {
        oldSlide.classList.add("exit-to-left");
        newSlide.classList.add("enter-from-right");
    } else {
        oldSlide.classList.add("exit-to-right");
        newSlide.classList.add("enter-from-left");
    }

    currentSlide = targetIndex;
    updateControls();

    transitionTimer = setTimeout(() => {
        finishTransition(oldSlide, newSlide);
    }, TRANSITION_DURATION + 50);
}

/* SHOW TOAST */

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

/* CONTINUE / GET STARTED */

nextBtn.addEventListener("click", () => {
    if (isTransitioning) return;

    if (currentSlide < slides.length - 1) {
        showSlide(currentSlide + 1, 1);
    } else {
        showToast("Get Started screen abhi design hona baaki hai.");
    }
});

/* SKIP */

skipBtn.addEventListener("click", () => {
    if (isTransitioning) return;

    showSlide(slides.length - 1, 1);
});

/* LOGIN */

loginBtn.addEventListener("click", () => {
    showToast("Login screen agle phase mein banayenge.");
});

/* TOUCH SWIPE SUPPORT */

let touchStartX = 0;
let touchStartY = 0;

onboarding.addEventListener("touchstart", (event) => {
    if (isTransitioning) return;

    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

onboarding.addEventListener("touchend", (event) => {
    if (isTransitioning) return;

    const endX = event.changedTouches[0].screenX;
    const endY = event.changedTouches[0].screenY;

    const differenceX = endX - touchStartX;
    const differenceY = endY - touchStartY;

    if (
        Math.abs(differenceX) < 50 ||
        Math.abs(differenceX) < Math.abs(differenceY)
    ) {
        return;
    }

    if (
        differenceX < 0 &&
        currentSlide < slides.length - 1
    ) {
        showSlide(currentSlide + 1, 1);
    } else if (
        differenceX > 0 &&
        currentSlide > 0
    ) {
        showSlide(currentSlide - 1, -1);
    }
}, { passive: true });

/* INITIAL SCREEN */

slides.forEach((slide, index) => {
    clearAnimationClasses(slide);
    slide.classList.toggle("active", index === 0);
});

currentSlide = 0;
isTransitioning = false;

updateControls();
