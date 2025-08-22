// Form Validation Script

function validateRegisterForm() {
    let username = document.forms["registerForm"]["username"].value.trim();
    let email = document.forms["registerForm"]["email"].value.trim();
    let password = document.forms["registerForm"]["password"].value.trim();

    // Username check
    if (username.length < 3) {
        alert("Username must be at least 3 characters long.");
        return false;
    }

    // Email check
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    // Password check
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }

    return true; // ✅ All good
}

function validateLoginForm() {
    let email = document.forms["loginForm"]["email"].value.trim();
    let password = document.forms["loginForm"]["password"].value.trim();

    if (email === "" || password === "") {
        alert("Both fields are required.");
        return false;
    }
    return true;
}
