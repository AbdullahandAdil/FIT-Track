
const slides = Array.from(document.querySelectorAll(".slide"));
const indicators = Array.from(document.querySelectorAll(".indicator"));

const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const loginBtn = document.getElementById("loginBtn");
const toast = document.getElementById("toast");

let currentSlide = 0;
let toastTimer;
let isTransitioning = false;
let transitionTimer;

const TRANSITION_DURATION = 680;

// Slide transition animations
const slideAnimationStyle = document.createElement("style");

slideAnimationStyle.textContent = `
  .slide.ft-enter-right {
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    transform: none !important;
    animation: fitTrackEnterRight 680ms cubic-bezier(.22,1,.36,1) both;
    z-index: 2;
  }

  .slide.ft-exit-left {
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: none !important;
    transform: none !important;
    animation: fitTrackExitLeft 680ms cubic-bezier(.22,1,.36,1) both;
    z-index: 1;
  }

  .slide.ft-enter-left {
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: auto !important;
    transform: none !important;
    animation: fitTrackEnterLeft 680ms cubic-bezier(.22,1,.36,1) both;
    z-index: 2;
  }

  .slide.ft-exit-right {
    visibility: visible !important;
    opacity: 1 !important;
    pointer-events: none !important;
    transform: none !important;
    animation: fitTrackExitRight 680ms cubic-bezier(.22,1,.36,1) both;
    z-index: 1;
  }

  @keyframes fitTrackEnterRight {
    from {
      transform: translateX(100%);
      opacity: 1;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes fitTrackExitLeft {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(-100%);
      opacity: 1;
    }
  }

  @keyframes fitTrackEnterLeft {
    from {
      transform: translateX(-100%);
      opacity: 1;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes fitTrackExitRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide.ft-enter-right,
    .slide.ft-exit-left,
    .slide.ft-enter-left,
    .slide.ft-exit-right {
      animation-duration: 1ms !important;
    }
  }
`;

document.head.appendChild(slideAnimationStyle);

// Update buttons and indicators
function updateControls() {
  indicators.forEach((indicator, i) => {
    indicator.classList.toggle("active", i === currentSlide);
  });

  if (currentSlide === slides.length - 1) {
    nextBtn.innerHTML = 'GET STARTED <span>→</span>';
    skipBtn.style.visibility = "hidden";
  } else {
    nextBtn.innerHTML = 'CONTINUE <span>→</span>';
    skipBtn.style.visibility = "visible";
  }
}

// Clean up after animation
function finishTransition(oldSlide, newSlide) {
  if (oldSlide) {
    oldSlide.classList.remove(
      "active",
      "ft-exit-left",
      "ft-exit-right"
    );
  }

  if (newSlide) {
    newSlide.classList.remove(
      "ft-enter-right",
      "ft-enter-left"
    );
    newSlide.classList.add("active");
  }

  isTransitioning = false;
  clearTimeout(transitionTimer);
}

// Change slide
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
  currentSlide = targetIndex;

  // Remove previous animation classes
  slides.forEach(slide => {
    slide.classList.remove(
      "ft-enter-right",
      "ft-enter-left",
      "ft-exit-left",
      "ft-exit-right"
    );
  });

  // Prepare incoming slide
  newSlide.classList.add("active");

  // Forward: new slide enters from right
  if (direction > 0) {
    oldSlide.classList.add("ft-exit-left");
    newSlide.classList.add("ft-enter-right");
  } else {
    // Backward: new slide enters from left
    oldSlide.classList.add("ft-exit-right");
    newSlide.classList.add("ft-enter-left");
  }

  updateControls();

  // Finish after animation
  transitionTimer = setTimeout(() => {
    finishTransition(oldSlide, newSlide);
  }, TRANSITION_DURATION + 30);
}

// Toast message
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Continue / Get Started button
nextBtn.addEventListener("click", () => {
  if (isTransitioning) return;

  if (currentSlide < slides.length - 1) {
    showSlide(currentSlide + 1, 1);
  } else {
    showToast("Get Started screen abhi design hona baaki hai.");
  }
});

// Skip button
skipBtn.addEventListener("click", () => {
  if (isTransitioning) return;

  showSlide(slides.length - 1, 1);
});

// Login button
loginBtn.addEventListener("click", () => {
  showToast("Login screen agle phase mein banayenge.");
});

// Touch swipe support
let touchStartX = 0;
let touchStartY = 0;

const onboarding = document.getElementById("onboarding");

onboarding.addEventListener("touchstart", (event) => {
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

// Initial screen
slides.forEach((slide, i) => {
  slide.classList.toggle("active", i === 0);
});

currentSlide = 0;
updateControls();
