// script.js

// Selecting DOM elements
const registrationForm = document.getElementById('registrationForm');
const userName = document.getElementById('userName');
const userEmail = document.getElementById('userEmail');
const userPassword = document.getElementById('userPassword');
const errorMessage = document.getElementById('errorMessage');
const resetBtn = document.getElementById('resetBtn');

// Task 1: Handle Form Submission
registrationForm.addEventListener('submit', function(event) {
    // Prevent page reload 
    event.preventDefault();
    
    // Clear previous error message [cite: 118]
    errorMessage.textContent = "";

    // Task 2: Required Name Validation [cite: 97-101]
    if (userName.value.trim() === "") {
        const msg = "Name is required";
        errorMessage.textContent = msg; // Task 5 [cite: 117]
        alert(msg); // Task 2 [cite: 98]
        return;
    }

    // Task 3: Email Validation (Check for "@") [cite: 105-108]
    if (!userEmail.value.includes("@")) {
        const msg = "Invalid Email";
        errorMessage.textContent = msg; // Task 5 [cite: 117]
        alert(msg); // Task 3 [cite: 106]
        return;
    }

    // Task 4: Password Length Check [cite: 111-114]
    if (userPassword.value.length < 6) {
        const msg = "Password must be at least 6 characters";
        errorMessage.textContent = msg; // Task 5 [cite: 117]
        alert(msg); // Task 4 [cite: 113]
        return;
    }

    // If all validations pass [cite: 94, 101, 108]
    alert("Form Submitted Successfully");
});

// Task 6: Reset Form Logic [cite: 120-123]
resetBtn.addEventListener('click', function() {
    registrationForm.reset(); // Clears all input fields
    errorMessage.textContent = ""; // Clears error messages
});