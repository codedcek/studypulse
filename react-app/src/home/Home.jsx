// Reading guide: this module contains the Home part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";
import Header from "../components/Header";
import pen_image from "../assets/pen.jpg";

/**
 * The Home page component.
 *
 * This is the main landing page for StudyPulse.
 * It provides motivational messages to support students with self-study.
 */
function Home() {

  const logo = `${import.meta.env.BASE_URL}Image  (2).png`;
  // Motivational messages for students.
  const messages = [
  "Small progress is still progress.",
  "Start early if you can, start now. Motivation usually comes after action.",
  "One completed task is better than ten planned tasks.",
  "Focus on one study session at a time.",
  "You do not need to feel ready. You need to begin.",
  "Discipline today creates fewer problems tomorrow.",
  "Your future self is built by what you do today.",
  "Study for twenty-five minutes, then reset your mind.",
  "Do the next small thing. That is enough to restart.",
  "Consistency beats panic when deadlines are close.",
  "The best way to get something done is to begin.",
  "You are capable of more than you think. Just start and see how far you can go.",
];

  // This state stores the message currently displayed on the page.
  const [message, setMessage] = useState(messages[0]);

  // Selects a random message when the button is clicked.
  function handleNewMessage() {
    const randomIndex = Math.floor(Math.random() * messages.length);
    setMessage(messages[randomIndex]);
  }

  return (
    <div className="container mx-auto p-4">
      <Header title="StudyPulse" />
      <img
        src={logo}
        alt="StudyPulse logo"
        className="mx-auto h-24 w-24 rounded-2xl mb-4"
      />

      <img
        src={pen_image}
        alt="Study desk with a pen"
        className="rounded hover:scale-102 transition-transform duration-500"
      />

      <section className="bg-white border rounded shadow-md p-6 mt-4">
        <h2 className="text-2xl font-bold mb-4">
          Motivational Message
        </h2>

        <p className="text-lg text-slate-700 mb-4">
          {message}
        </p>

        <button
          onClick={handleNewMessage}
          className="bg-blue-500 text-white px-4 py-2 rounded shadow-md hover:bg-blue-700"
        >
          New Message
        </button>
      </section>

      <p className="mt-4 text-center text-slate-700">
        Welcome to <span className="font-bold">StudyPulse</span>, a student productivity app for tasks, journaling, focus sessions, and self-study motivation.
      </p>
    </div>
  );
}

export default Home;