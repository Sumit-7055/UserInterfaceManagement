// Simulate officer login (this would typically be fetched from a login system)
document.addEventListener("DOMContentLoaded", function() {
    // Fetch and display officer's username
    const username = localStorage.getItem("officerUsername") || "Officer";
    document.getElementById("username").textContent = username;

    // Logout functionality
    document.getElementById("logout").addEventListener("click", function(event) {
        event.preventDefault();
        // Clear officer details from localStorage
        localStorage.removeItem("officerUsername");
        alert("You have been logged out.");
        // Redirect to login page (or the first page of the project)
        window.location.href = "login.html";
    });
});
