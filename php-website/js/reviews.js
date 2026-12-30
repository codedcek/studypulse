// Reading guide: this module contains the reviews part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
"use strict";

const reviewsContainer = document.getElementById("reviews");
const reviewCount = document.getElementById("reviewCount");
const ratingFilter = document.getElementById("ratingFilter");

// Store all reviews after loading reviews.json.
let allReviews = [];

// Fetch reviews from the JSON file.
fetch("data/reviews.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (reviews) {
        console.log(reviews);

        allReviews = reviews;
        reviewCount.textContent = reviews.length;

        displayGroupedReviews(allReviews);
    })
    .catch(function (error) {
        console.error("Error loading reviews:", error);
        reviewsContainer.innerHTML = "<p>Unable to load reviews.</p>";
    });

// Filter reviews when the selected rating changes.
ratingFilter.addEventListener("change", function () {
    const selectedRating = ratingFilter.value;

    if (selectedRating === "all") {
        reviewCount.textContent = allReviews.length;
        displayGroupedReviews(allReviews);
        return;
    }

    const filteredReviews = allReviews.filter(function (review) {
        return Number(review.rating) === Number(selectedRating);
    });

    reviewCount.textContent = filteredReviews.length;
    displayGroupedReviews(filteredReviews);
});

// Display reviews grouped by rating from 5 stars down to 1 star.
function displayGroupedReviews(reviews) {
    reviewsContainer.innerHTML = "";

    for (let rating = 5; rating >= 1; rating--) {
        const group = reviews.filter(function (review) {
            return Number(review.rating) === rating;
        });

        if (group.length > 0) {
            const ratingSection = document.createElement("section");
            ratingSection.className = "rating-group";

            const heading = document.createElement("h3");
            heading.className = "rating-heading";
            heading.textContent = rating + "-star reviews (" + group.length + ")";

            const grid = document.createElement("div");
            grid.className = "review-grid";

            group.forEach(function (review) {
                const card = createReviewCard(review);
                grid.appendChild(card);
            });

            ratingSection.appendChild(heading);
            ratingSection.appendChild(grid);
            reviewsContainer.appendChild(ratingSection);
        }
    }
}

// Create one review card.
function createReviewCard(review) {
    const article = document.createElement("article");
    article.className = "review-card";

    const title = document.createElement("h4");
    title.textContent = review.title || "Untitled review";

    const stars = document.createElement("p");
    stars.className = "stars";
    stars.textContent = createStars(review.rating);

    const text = document.createElement("p");
    text.className = "review-text";
    text.textContent = review.review || "No written review provided.";

    const reviewer = document.createElement("p");
    reviewer.className = "reviewer";
    reviewer.textContent = createReviewerText(review);

    const date = document.createElement("p");
    date.className = "review-date";
    date.textContent = formatDate(review.time);

    article.appendChild(title);
    article.appendChild(stars);
    article.appendChild(text);
    article.appendChild(reviewer);
    article.appendChild(date);

    return article;
}

// Convert rating number into star symbols.
function createStars(rating) {
    let output = "";

    for (let i = 1; i <= 5; i++) {
        if (i <= Number(rating)) {
            output = output + "★";
        } else {
            output = output + "☆";
        }
    }

    return output;
}

// Build reviewer text even when some JSON fields are empty.
function createReviewerText(review) {
    const name = review.reviewer.name || "Anonymous";

    const city = review.reviewer.location.city;
    const country = review.reviewer.location.country;

    if (city && country) {
        return name + " — " + city + ", " + country;
    }

    if (city) {
        return name + " — " + city;
    }

    if (country) {
        return name + " — " + country;
    }

    return name;
}

// Convert timestamp into readable date.
function formatDate(timestamp) {
    const date = new Date(timestamp);

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}