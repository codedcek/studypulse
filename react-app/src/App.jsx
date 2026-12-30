// Reading guide: this module contains the App part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Menu from "./components/Menu";
import NotFound from "./components/NotFound";
import Home from "./home/Home";
import Todo from "./todo/Todo";
import Journal from "./journal/Journal";
import Timer from "./timer/Timer";

/**
 * The main App component. This sets up routing for the application.
 * Todo and Journal state are stored here so they are not lost when
 * the user moves between pages.
 */
function App() {
  // Todo state has been lifted up from Todo.jsx.

  // Journal state has been lifted up from Journal.jsx.
  // It starts as an empty array instead of hardcoded journal entries.
  // Read saved journal entries from localStorage .
  const [journal, setJournal] = useState(function () {
    const stored = localStorage.getItem("journal");

    if (stored) {
      // Parse JSON text into JavaScript values. Invalid JSON throws and needs an error path.
      // Successful parsing does not by itself prove the value has the fields this app expects.
      return JSON.parse(stored);
    } else {
      return [];
    }
  });
  // add a key-value pair to localStorage
  // Read saved todos from localStorage
  const [todos, setTodos] = useState(function() {
    const stored = localStorage.getItem('todos');
    if (stored) {
      return JSON.parse(stored);
    } else {
      return [];
    }
  });
  return (
    <div className="bg-white min-h-screen shadow-2xl">
      <Menu />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/todo"
          element={<Todo todos={todos} setTodos={setTodos} />}
        />

        <Route
          path="/journal"
          element={<Journal journal={journal} setJournal={setJournal} />}
        />
        <Route path="/timer" element={<Timer />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;