<?php
/*
 * This file supplies the nav fragment part of the PHP application.
 * Reading guide: PHP runs on the server; echo writes into the HTTP response body.
 */

// This function creates the navigation menu and highlights the current page.
function nav_fragment($selected) {
    // These variables are used to apply the selected CSS class to the active page.
    $home = '';
    $about = '';
    $reviews = '';

    // Check which page is currently selected and apply the selected class.
    if ($selected == 'home') {
        $home = 'selected';
    } elseif ($selected == 'about') {
        $about = 'selected';
    } elseif ($selected == 'reviews') {
        $reviews = 'selected';
    }

    return <<<EOT
<nav>
    <ul>
        <li class="$home"><a href="./">Home</a></li>
        <li class="$about"><a href="about">Study advice</a></li>
        <li class="$reviews"><a href="reviews">Reviews</a></li>
    </ul>
</nav>
EOT;
}
