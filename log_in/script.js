const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// Add logic to handle login functionality
const signInForm = document.querySelector('.sign-in form');
signInForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent form submission to allow checking credentials

    const emailInput = signInForm.querySelector('input[type="email"]').value;
    const passwordInput = signInForm.querySelector('input[type="password"]').value;

    // Check if email and password match the specified credentials
    if (emailInput === 'brucewayne@gmail.com' && passwordInput === 'I\'m Batman') {
        // Redirect to another HTML file if credentials are correct
        window.location.href = '/Users/akshaikumarn/DevZone/Sprints/home/index.html'; // Change 'dashboard.html' to the actual file
    } else {
        // Show an error message if credentials are incorrect
        alert('Incorrect email or password. Please try again.');
    }
});
