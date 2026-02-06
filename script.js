const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
});

function validateForm() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let isValid = true;

    // Name validation
    if (name.value.trim() === "") {
        showError(name, "Name is required");
        isValid = false;
    } else {
        clearError(name);
    }

    // Email validation
    if (email.value.trim() === "") {
        showError(email, "Email is required");
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError(email, "Enter a valid email");
        isValid = false;
    } else {
        clearError(email);
    }

    // Password validation
    if (password.value.trim() === "") {
        showError(password, "Password is required");
        isValid = false;
    } else {
        clearError(password);
    }

    // Confirm password validation
    if (confirmPassword.value.trim() === "") {
        showError(confirmPassword, "Confirm your password");
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        isValid = false;
    } else {
        clearError(confirmPassword);
    }

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
    }
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error");
    error.textContent = message;
}

function clearError(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector(".error");
    error.textContent = "";
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
