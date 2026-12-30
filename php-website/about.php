<?php
/*
 * This file supplies the about part of the PHP application.
 * Reading guide: PHP runs on the server; echo writes into the HTTP response body.
 */
include 'includes/header_fragment.php';
include 'includes/nav_fragment.php';
include 'includes/footer_fragment.php';
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudyPulse | Study Advice</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>
    <?php echo header_fragment(); ?>
    <?php echo nav_fragment("about"); ?>

    <main>
        <!-- Introduction explaining how StudyPulse supports student study habits. -->
        <section class="page-intro">
            <h2>How to study effectively with StudyPulse</h2>

            <p>
                StudyPulse is designed around simple study habits. It helps students organise work,
                reflect on progress and use timed study sessions to stay focused.
            </p>
        </section>

        <!-- Advice section about using the to-do list feature effectively. -->
        <section class="advice-section">
            <h3>Using the to-do list</h3>

            <p>
                A to-do list can help students turn large assignments into smaller actions.
                Instead of writing vague goals like “do coursework”, students can write specific
                tasks such as “write introduction”, “check references” or “test the final website”.
            </p>

            <ul>
                <li>Add tasks before starting a study session.</li>
                <li>Edit tasks when the work becomes clearer.</li>
                <li>Mark completed tasks to track progress.</li>
                <li>Delete tasks that are no longer needed.</li>
            </ul>
        </section>

        <!-- Advice section about using the reflective journal effectively. -->     
        <section class="advice-section">
            <h3>Using the reflective journal</h3>

            <p>
                A journal helps students reflect on what they have completed, what they found
                difficult and what they need to improve next time.
            </p>

            <ul>
                <li>Write a short entry after each study session.</li>
                <li>Use the date and time to track when reflections were created.</li>
                <li>Edit entries if more detail needs to be added later.</li>
                <li>Search entries to find previous reflections quickly.</li>
            </ul>
        </section>

        <!-- Advice section about using the study timer effectively. -->
        <section class="advice-section">
            <h3>Using the study timer</h3>

            <p>
                Timed study sessions can make work feel more manageable. StudyPulse includes
                a 25-minute Pomodoro-style option to help students focus for a short period
                before taking a break.
            </p>

            <ul>
                <li>Choose a study duration.</li>
                <li>Start the timer and focus on one task.</li>
                <li>Pause if needed.</li>
                <li>Reset the timer before starting a new session.</li>
            </ul>
        </section>
    </main>

    <?php echo footer_fragment(); ?>
</body>
</html>