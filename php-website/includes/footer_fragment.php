<?php
/*
 * This file supplies the footer fragment part of the PHP application.
 * Reading guide: PHP runs on the server; echo writes into the HTTP response body.
 */

// This function returns the shared footer used on every page.
function footer_fragment() {
    // The footer includes the copyright notice, name and student ID required for the coursework.
    return <<<EOT
<footer>
    <p>&copy; 2026 StudyPulse</p>
    <p>Chisom E. Kalu — Student ID: W12345678</p>
</footer>
EOT;
}
