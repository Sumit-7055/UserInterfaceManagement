// Simulate user login (this would typically be fetched from a login system)
document.addEventListener("DOMContentLoaded", function() {
    // Fetch and display username
    const username = localStorage.getItem("username") || "Guest";
    document.getElementById("username").textContent = username;

    // Logout functionality
    document.getElementById("logout").addEventListener("click", function(event) {
        event.preventDefault();
        // Clear user details from localStorage
        localStorage.removeItem("username");
        alert("You have been logged out.");
        // Redirect to login page
        window.location.href = "login.html";
    });
});
