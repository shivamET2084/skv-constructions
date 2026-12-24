
// =====================================
// SKV CONSTRUCTIONS
// JAVASCRIPT FUNCTIONALITY
// =====================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


// 2. CLOSE MOBILE MENU AFTER CLICK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";

    });

});


// 3. WHATSAPP ENQUIRY MESSAGE

const phoneNumber = "919695344800";

const message =
    "I visited your website and was impressed by your carpentry work. I am interested in your services and would like to discuss my requirements. Thank you!";

const whatsappURL =
    "https://api.whatsapp.com/send?phone=" +
    phoneNumber +
    "&text=" +
    encodeURIComponent(message);


// 4. APPLY WHATSAPP LINK TO ALL BUTTONS

const whatsappButtons =
    document.querySelectorAll(".whatsapp-link");

whatsappButtons.forEach(function (button) {

    button.href = whatsappURL;
    button.target = "_blank";
    button.rel = "noopener noreferrer";

});


// 5. IMAGE ERROR HANDLING

const images = document.querySelectorAll(".photo");

images.forEach(function (img) {

    img.addEventListener("error", function () {

        img.style.display = "none";

    });

});


// 6. AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

