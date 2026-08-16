const arrow = document.getElementById("scrollArrow");

const sections = ["home", "features", "community", "about"];
let index = 0;

arrow.addEventListener("click", function (e) {
    e.preventDefault();

    index++;

    if (index >= sections.length) {
        index = sections.length - 1;
        return;
    }

    document.getElementById(sections[index]).scrollIntoView({
        behavior: "smooth"
    });
});

/* Hamburger Menu Toggle */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
});

/* Close menu when a link is clicked */
const navLinks = navMenu.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

/* Close menu when clicking outside */
document.addEventListener("click", function (e) {
    if (!e.target.closest(".navbar")) {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
    }
});

