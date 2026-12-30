<?php
/*
 * This file supplies the reviews part of the PHP application.
 * Reading guide: PHP runs on the server; echo writes into the HTTP response body.
 */
// Include reusable PHP fragments for the shared header, navigation and footer.
include 'includes/header_fragment.php';
include 'includes/nav_fragment.php';
include 'includes/footer_fragment.php';
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudyPulse | Reviews</title>
    <link rel="stylesheet" href="css/style.css">

    <!-- JavaScript file used to fetch and display the reviews from reviews.json. -->
    <script src="js/reviews.js" defer></script>
</head>

<body>
    <?php echo header_fragment(); ?>
    <?php echo nav_fragment("reviews"); ?>

    <main>
        <!-- Introduction explaining how reviews are loaded and grouped. -->
        <section class="page-intro">
            <h2>StudyPulse reviews</h2>

            <p>
                These reviews are loaded from the Blackboard reviews.json file using JavaScript.
                They are grouped by star rating, with 5-star reviews shown first and 1-star reviews last.
            </p>
        </section>

        <!-- This section displays the number of reviews loaded from reviews.json. -->
        <section class="reviews-summary">
            <p>Total reviews loaded: <span id="reviewCount">0</span></p>
        </section>

        <!-- This filter allows users to view reviews by star rating. -->
        <section class="reviews-filter">
            <label for="ratingFilter">Filter reviews by rating:</label>

            <select id="ratingFilter">
                <option value="all">All ratings</option>
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
                <option value="3">3 stars</option>
                <option value="2">2 stars</option>
                <option value="1">1 star</option>
            </select>
        </section>

        <!-- JavaScript inserts the grouped review cards into this container. -->
        <div id="reviews">
            <p>Loading reviews...</p>
        </div>
    </main>

    <?php echo footer_fragment(); ?>
</body>
</html>