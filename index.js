const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
var typed = new Typed(".typing", {
strings: [
"Frontend Developer",
"Website Designer",
"Freelance Web Developer"
],
typeSpeed:60,
backSpeed:40,
loop:true
});
toggle.addEventListener("click", () => {

nav.classList.toggle("active");

});
