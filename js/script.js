function login() {
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const error = document.getElementById('error');

    const validEmail = "admin@gmail.com";
    const validPassword = "admin123";

    if(email.value === validEmail && password.value === validPassword) {
        error.innerText = "";
        // email.style.color = "black";     
        // password.style.color = "black";
        alert("Login successful!");
    } else {
        error.innerText = "Invalid email or password.";
        // email.style.color = "red";
        // password.style.color = "red";
    }
}

function showPassword() {
    const password = document.getElementById("password");

    const icon = document.getElementById("eye-icon");
    if(password.type === "password"){
        password.type="text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
    else{
        password.type="password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

function togglePassword(inputId, eyeId) {
    const password = document.getElementById(inputId);
    const eye = document.getElementById(eyeId);

    if (password.type === "password") {
        password.type = "text";
        eye.classList.remove("fa-eye");
        eye.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        eye.classList.remove("fa-eye-slash");
        eye.classList.add("fa-eye");
    }
}

function toggleMenu() {
    let menu = document.getElementById("navMenu");
    let icon = document.getElementById("menuIcon");

    menu.classList.toggle("show");

    if (menu.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}