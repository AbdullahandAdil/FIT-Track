
const createAccountBtn = document.getElementById("createAccountBtn");
const loginBtn = document.getElementById("loginBtn");
const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

createAccountBtn.addEventListener("click", () => {
    showToast("Account creation screen hum agle step mein banayenge.");
});

loginBtn.addEventListener("click", () => {
    showToast("Login screen hum agle step mein banayenge.");
});
