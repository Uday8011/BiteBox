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