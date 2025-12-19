document.addEventListener("DOMContentLoaded", function () {
    let isLoggedIn = false;

    function redirectToLogin() {
        if (!isLoggedIn) {
            alert("Please login first!");
            window.location.href = 'log_in/index.html';
        }
    }

    const protectedElements = document.querySelectorAll(".protected-link, .protected-button");

    protectedElements.forEach(element => {
        element.addEventListener("click", function (e) {
            if (!isLoggedIn) {
                e.preventDefault();
                redirectToLogin();
            }
        });
    });

    document.getElementById("Login").addEventListener("click", function () {
        window.location.href = 'log_in/index.html';
    });
    document.getElementById("Signup").addEventListener("click", function () {
        window.location.href = 'log_in/index.html';
    });
});
