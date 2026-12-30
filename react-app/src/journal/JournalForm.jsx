// Reading guide: this module contains the Journal Form part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";

/**
 * JournalForm component.
 *
 * This component contains the textarea and add button for creating
 * new journal entries.
 */
function JournalForm(props) {
  // This state stores the text currently typed into the textarea.
  const [text, setText] = useState("");

  // Handle the add button click to add a new journal entry.
  function handleSubmit() {
    // Trim any leading or trailing whitespace from the input text.
    const trimmed = text.trim();

    // If the trimmed text is empty, do not add a new journal entry.
    if (!trimmed) return;

    // Call the addJournalEntry function passed in through props.
    props.addJournalEntry(trimmed);

    // Clear the textarea after adding the entry.
    setText("");
  }

  return (
    <div className="flex gap-2 mb-4">
      <textarea
        value={text}
        maxLength="500"
        rows="8"
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new journal entry..."
        className="flex-1 border rounded px-2 py-1"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white shadow-md hover:bg-blue-700 h-12 w-20 rounded"
      >
        Add
      </button>
    </div>
  );
}

export default JournalForm;