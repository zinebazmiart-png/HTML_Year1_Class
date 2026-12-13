const header = document.querySelector("header");

const Shadowbtn = document.getElementById("Shdw-btn");

Shadowbtn.addEventListener("click", function(e) {

});

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        header.classList.add("show");
    } else {
        header.classList.remove("show");
    }

});

const shopBtn = document.getElementById("shopBtn");
const shopDropdown = document.getElementById("shopDropdown");

shopBtn.addEventListener("mouseenter", function(e) {
    e.preventDefault();

    shopDropdown.classList.toggle("active");
});

document.addEventListener("click", function(e) {
    if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
        shopDropdown.classList.remove("active");
    }
});
document.addEventListener("mouseleave", function(e) {
    if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
        shopDropdown.classList.remove("active");
    }
});