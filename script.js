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
    
    // Clear previous error message 
    errorMessage.textContent = "";

    // Task 2: Required Name Validation  
    if (userName.value.trim() === "") {
        const msg = "Name is required";
        errorMessage.textContent = msg;  
        alert(msg);  
        return;
    }

    // Task 3: Email Validation (Check for "@")  
    if (!userEmail.value.includes("@")) {
        const msg = "Invalid Email";
        errorMessage.textContent = msg;  
        alert(msg); // Task 3 [cite: 106]
        return;
    }

    // Task 4: Password Length Check  
    if (userPassword.value.length < 6) {
        const msg = "Password must be at least 6 characters";
        errorMessage.textContent = msg; // Task 5 [cite: 117]
        alert(msg); // Task 4  
        return;
    }

    // If all validations pass  
    alert("Form Submitted Successfully");
});

// Task 6: Reset Form Logic  
resetBtn.addEventListener('click', function() {
    registrationForm.reset(); // Clears all input fields
    errorMessage.textContent = ""; // Clears error messages
});
