const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('error-msg');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Simple validation
    if(username === "" || password === "") {
        errorMsg.textContent = "Both fields are required!";
        return;
    }

    // Dummy login check
    if(username === "admin" && password === "1234") {
        // alert("Login successful!");
        window.location.href="welcome.html"
        errorMsg.textContent = "";
        loginForm.reset();
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});
