document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const errorMsg = document.getElementById('error-msg');

    signupForm.addEventListener('submit', function(event) {
        // Prevent the form from submitting to a server
        event.preventDefault();
        
        // Clear previous error message
        errorMsg.textContent = "";

        // Get values from all input fields
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();

        // 1. Check if any fields are empty
        if (!username || !email || !password || !confirmPassword) {
            errorMsg.textContent = "All fields are required!";
            return;
        }

        // 2. Check for a valid email format using a simple regex
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            errorMsg.textContent = "Please enter a valid email address.";
            return;
        }
        
        // 3. Check if passwords are long enough
        if (password.length < 8) {
            errorMsg.textContent = "Password must be at least 8 characters long.";
            return;
        }

        // 4. Check if passwords match
        if (password !== confirmPassword) {
            errorMsg.textContent = "Passwords do not match!";
            return;
        }

        // If all validation passes:
        alert("Account created successfully!");
        
        // For this example, we'll just clear the form.
        signupForm.reset();
    });
});