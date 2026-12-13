
const Shadowbtn = document.getElementById("Shdw-btn");

Shadowbtn.addEventListener("click", function(e) {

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