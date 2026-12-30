<?php
/*
 * This file supplies the index part of the PHP application.
 * Reading guide: PHP runs on the server; echo writes into the HTTP response body.
 */
// Include reusable PHP fragments for the page header, navigation and footer.
include 'includes/header_fragment.php';
include 'includes/nav_fragment.php';
include 'includes/footer_fragment.php';
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudyPulse | Home</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>
    <?php echo header_fragment(); ?>
    <?php echo nav_fragment("home"); ?>

    <!-- Main content for the StudyPulse advertising home page. -->
    <main>
        <!-- Hero section introduces the app and links users to the deployed PWA. -->
        <section class="hero">
            <div class="hero-text">
                <h2>Build better study habits with StudyPulse</h2>

                <p>
                    StudyPulse is a progressive web app designed to help students stay organised,
                    reflect on their progress, and manage focused study sessions.
                </p>

                <p>
                    The app includes motivational messages, a to-do list, a personal journal,
                    and a Pomodoro-style study timer.
                </p>

                <a class="button-link" href="https://w12345678.webspace.example/Coursework_app/">
                    Open the StudyPulse app
                </a>
            </div>

            <div class="hero-image">
                <img src="images/app-screenshot.png" alt="Screenshot of the StudyPulse app">
            </div>
        </section>

        <!-- Feature cards summarise the main tools available in the StudyPulse app. -->
        <section class="feature-grid">
            <article>
                <h3>Motivational messages</h3>
                <p>Short study-focused messages help students reset their mindset before starting work.</p>
            </article>

            <article>
                <h3>To-do list</h3>
                <p>Students can create, edit, complete and delete tasks to manage their workload.</p>
            </article>

            <article>
                <h3>Journal</h3>
                <p>The personal journal supports reflection and keeps entries in a timeline.</p>
            </article>

            <article>
                <h3>Study timer</h3>
                <p>The timer supports focused study sessions, including a 25-minute Pomodoro option.</p>
            </article>
        </section>
    </main>

    <?php echo footer_fragment(); ?>
</body>
</html>