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


const reviewsTrack = document.querySelector(".Reviews-Track");
const reviews = document.querySelectorAll(".Reviews-Track > div");

const nextReview = document.querySelector(".review-arrow.next");
const prevReview = document.querySelector(".review-arrow.prev");

let currentReview = 0;

nextReview.addEventListener("click", function() {

    currentReview++;

    if (currentReview > reviews.length - 3) {
        currentReview = 0;
    }

    reviewsTrack.style.transform = `translateX(-${currentReview * 33.333}%)`;

});

prevReview.addEventListener("click", function() {

    currentReview--;

    if (currentReview < 0) {
        currentReview = reviews.length - 3;
    }

    reviewsTrack.style.transform = `translateX(-${currentReview * 33.333}%)`;

});