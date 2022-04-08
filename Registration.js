document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    form.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission
    // Basic validation checks
    if (validateForm()) {
    // Generate the username based on the consumer's name and a random number
    const username = generateUsername(form.customerName.value);
    // Store data in local storage
    localStorage.setItem('username', username);
    localStorage.setItem('name', form.customerName.value);
    localStorage.setItem('email', form.email.value);
    // Reset the form
    form.reset();
    // Redirect to the acknowledgment page
    window.location.href = 'acknowledgement.html';
    } else {
    alert('Please fill in the form correctly.');
    }
    });
    function validateForm() {
    // Check if passwords match
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    if (password !== confirmPassword) {
    alert('Passwords do not match.');
    return false;
    }
    // Check if the mobile number is exactly 10 digits
    const mobileNumber = form.mobileNumber.value;
    const mobilePattern = /^\d{10}$/;
    if (!mobilePattern.test(mobileNumber)) {
    alert('Mobile number must be exactly 10 digits.');
    return false;
    }
    // Check if the zip code is 5 or 6 digits
    const zipCode = form.zipCode.value;
    const zipPattern = /^\d{5,6}$/;
    if (!zipPattern.test(zipCode)) {
    alert('Zip code must be 5 or 6 digits.');
    return false;
    }
    // Further validation can be added as needed
    return true;
    }
    function generateUsername(name) {
    // Generate a username based on the consumer's name and a random number
    const randomNumber = Math.floor(Math.random() * 1000);
    return name.replace(/\s+/g, '').toLowerCase() + randomNumber; // Remove spaces and
    make it lowercase
    }
    });


