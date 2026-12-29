
// MOBILE NAVIGATION MENU

function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}

// CLOSE MENU AFTER CLICKING A LINK

const menuLinks = document.querySelectorAll(".nav-links a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        const navLinks = document.getElementById("navLinks");

        navLinks.classList.remove("active");
    });
});

// CURRENT YEAR IN FOOTER

const footer = document.querySelector("footer p");

if (footer) {
    const currentYear = new Date().getFullYear();

    footer.innerHTML = footer.innerHTML.replace(
        /2026/,
        currentYear
    );
}

console.log("FOVEATECH website loaded successfully!");
