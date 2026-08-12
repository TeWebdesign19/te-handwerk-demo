const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

if (menuButton && nav) {

menuButton.addEventListener("click", () => {

nav.classList.toggle("mobile-open");

});


const navLinks = nav.querySelectorAll("a");

navLinks.forEach((link) => {

link.addEventListener("click", () => {

nav.classList.remove("mobile-open");

});

});

}