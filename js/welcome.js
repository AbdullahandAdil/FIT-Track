
const slides = Array.from(document.querySelectorAll(".slide"));
const indicators = Array.from(document.querySelectorAll(".indicator"));

const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const loginBtn = document.getElementById("loginBtn");
const toast = document.getElementById("toast");

let currentSlide = 0;
let toastTimer;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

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

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

nextBtn.addEventListener("click", () => {
  if (currentSlide < slides.length - 1) {
    showSlide(currentSlide + 1);
  } else {
    showToast("Get Started screen abhi design hona baaki hai.");
  }
});

skipBtn.addEventListener("click", () => {
  showSlide(slides.length - 1);
});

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
  const endX = event.changedTouches[0].screenX;
  const endY = event.changedTouches[0].screenY;

  const differenceX = endX - touchStartX;
  const differenceY = endY - touchStartY;

  if (Math.abs(differenceX) < 50 ||
      Math.abs(differenceX) < Math.abs(differenceY)) {
    return;
  }

  if (differenceX < 0 && currentSlide < slides.length - 1) {
    showSlide(currentSlide + 1);
  } else if (differenceX > 0 && currentSlide > 0) {
    showSlide(currentSlide - 1);
  }
}, { passive: true });

// Initial screen
showSlide(0);
