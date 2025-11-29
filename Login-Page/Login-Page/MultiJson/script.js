const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('error-msg');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
        errorMsg.textContent = "Both fields are required!";
        return;
    }

    // Check if user exists in the array
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        alert(`Welcome, ${user.username}!`);
        errorMsg.textContent = "";
        loginForm.reset();
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});
