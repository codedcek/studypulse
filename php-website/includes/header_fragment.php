<?php
/*
 * This file supplies the header fragment part of the PHP application.
 * Reading guide: PHP runs on the server; echo writes into the HTTP response body.
 */

// This function returns the shared header used on every page of the StudyPulse website.
function header_fragment() {
    // The header displays the StudyPulse logo, app name and short description.
    return <<<EOT
<header>
    <div class="header-content">
        <img src="images/logo.png" alt="StudyPulse logo" class="logo">
        <div>
            <h1>StudyPulse</h1>
            <p>Student productivity for focus, reflection and better study habits.</p>
        </div>
    </div>
</header>
EOT;
}
