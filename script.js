

const loginPage = document.getElementById("login");
const signupPage = document.getElementById("signup");

const openSignup = document.getElementById("openSignup");
const openLogin = document.getElementById("openLogin");


// PAGE NAVIGATION

openSignup.addEventListener("click", function(event) {
    event.preventDefault();

    loginPage.classList.add("hidden");
    signupPage.classList.remove("hidden");
});

openLogin.addEventListener("click", function(event) {
    event.preventDefault();

    signupPage.classList.add("hidden");
    loginPage.classList.remove("hidden");
});


// SHOW / HIDE PASSWORD

const eyeButtons = document.querySelectorAll(".eye");

eyeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const target = button.dataset.target;
        const input = document.getElementById(target);

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "🙈";
        } else {
            input.type = "password";
            button.textContent = "👁";
        }

    });

});


// COMMON MESSAGE FUNCTION

function showMessage(element, text, type) {
    element.textContent = text;
    element.className = "message " + type;
}


// SIGNUP VALIDATION

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message = document.getElementById("signupMessage");

    if (name.length < 3) {
        showMessage(message, "Enter a valid full name!", "error");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showMessage(message, "Enter a valid 10 digit phone number!", "error");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage(message, "Enter a valid email address!", "error");
        return;
    }

    if (password.length < 8) {
        showMessage(message, "Password must have at least 8 characters!", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage(message, "Passwords do not match!", "error");
        return;
    }

    showMessage(message, "Account details validated successfully!", "success");

    signupForm.reset();

});


// LOGIN FORM

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    if (username === "" || password === "") {
        showMessage(message, "Please fill all fields!", "error");
        return;
    }

    showMessage(
        message,
        "Login form validated! Backend authentication required.",
        "success"
    );

});


// FORGOT PASSWORD

document.getElementById("forgot").addEventListener("click", function(event) {

    event.preventDefault();

    alert("Password recovery requires backend integration.");

});
