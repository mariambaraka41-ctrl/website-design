
const bookingButtons = document.querySelectorAll(".book-btn");

bookingButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if (isLoggedIn === "true") {

            window.location.href = "booking.html";

        } else {

            alert("من فضلك سجل الدخول أولاً");

            window.location.href = "login.html";

        }

    });

});
س