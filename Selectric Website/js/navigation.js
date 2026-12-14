// Simple button - retrieves the buttons ID from HTML
const Shadowbtn = document.getElementById("Shdw-btn");

Shadowbtn.addEventListener("click", function(e) {

});

// Selects the main review container, all individual review elements, the previous and the next navigation buttons.
// These references are used to control the position of the carousel and move between the reviews without reloading the page.

const reviewsTrack = document.querySelector(".Reviews-Track");
const reviews = document.querySelectorAll(".Reviews-Track > div");

const nextReview = document.querySelector(".review-arrow.next");
const prevReview = document.querySelector(".review-arrow.prev");

// Keeps track of the currently displayed review position.
// The value starts at zero, meaning the carousel begins with the first review.
let currentReview = 0;

// Adds a click event listener to the next button. Each click increases the current review position by one, moving the carousel forward.
// When the last review is reached the reviews loop and go back to the start.
nextReview.addEventListener("click", function() {

    currentReview++;

    if (currentReview > reviews.length - 3) {
        currentReview = 0;
    }

    // Updates the horizontal position of the review track (translateX). Each movement shifts the track by 33.333% (since the track shows 3 reviews at a time, I devided the space by 3. So 33.333%), bringing the next review into view.

    reviewsTrack.style.transform = `translateX(-${currentReview * 33.333}%)`;

});
 // Same concept but reversed. The current review is minused so the user can see the previous review.
prevReview.addEventListener("click", function() {

    currentReview--;

    if (currentReview < 0) {
        currentReview = reviews.length - 3;
    }

    reviewsTrack.style.transform = `translateX(-${currentReview * 33.333}%)`;

});