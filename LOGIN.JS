document.addEventListener("DOMContentLoaded", function () {
    // Function to handle form submission
    function handleFormSubmit(event, formId, errorMessageId) {
        event.preventDefault(); // Prevent form from submitting

        const userId = document.querySelector(`#${formId} input[name="userId"]`).value;
        const password = document.querySelector(`#${formId} input[name="password"]`).value;
        const errorMessage = document.getElementById(errorMessageId);

        // Clear any previous error messages
        errorMessage.textContent = "";

        // Simple validation
        if (userId.length < 5 || userId.length > 20) {
            errorMessage.textContent = "User ID must be between 5 and 20 characters.";
            return;
        }

        if (password.length < 8 || password.length > 30) {
            errorMessage.textContent = "Password must be between 8 and 30 characters.";
            return;
        }

        // If everything is fine, submit the form or perform further actions
        // For demonstration, we just log success to the console
        console.log("Form submitted successfully");
    }

    // Add event listeners for form submissions
    document.getElementById("loginForm1").addEventListener("submit", function (event) {
        handleFormSubmit(event, "loginForm1", "errorMessage1");
    });

    document.getElementById("loginForm2").addEventListener("submit", function (event) {
        handleFormSubmit(event, "loginForm2", "errorMessage2");
    });
});