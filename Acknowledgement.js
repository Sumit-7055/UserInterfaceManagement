document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('username');
    const name = localStorage.getItem('name');
    const email = localStorage.getItem('email');
    // Display the stored data
    document.getElementById('displayUsername').textContent = username || 'N/A';
    document.getElementById('displayName').textContent = name || 'N/A';
    document.getElementById('displayEmail').textContent = email || 'N/A';
    // Set up the button to redirect to the login page
    document.getElementById('loginButton').addEventListener('click', () => {
    window.location.href = 'consumer-login.html';
    });
    });