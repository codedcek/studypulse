// Reading guide: this module contains the Journal Item part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";

/**
 * The JournalItem component renders a single journal entry in the list.
 * It displays the date, time, text content, and edit/delete buttons.
 */
function JournalItem(props) {
  // Controls whether this journal entry is currently being edited.
  const [isEditing, setIsEditing] = useState(false);

  // Stores the edited journal text while the user types.
  const [editText, setEditText] = useState(props.text);

  const date = new Date(props.time);

  const formattedDate = date.toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // If a search term is provided and the journal entry text does not include
  // the search term, return null to exclude this entry from the rendered list.
  if (
    props.search &&
    !props.text.toLowerCase().includes(props.search.toLowerCase())
  ) {
    return null;
  }

  // Save the edited journal text.
  function handleSave() {
    const trimmed = editText.trim();

    if (!trimmed) return;

    props.onEdit(props.time, trimmed);
    setIsEditing(false);
  }

  return (
    <li className="mb-2 p-2 border rounded">
      <h3 className="text-lg font-bold">{formattedDate}</h3>

      {/* Show a textarea when editing, otherwise show the saved journal text. */}
      {isEditing ? (
        <textarea
          value={editText}
          maxLength="500"
          rows="4"
          onChange={(e) => setEditText(e.target.value)}
          className="border rounded px-2 py-1 w-full mt-2"
        />
      ) : (
        <p className="text-slate-800">{props.text}</p>
      )}

      <div className="flex gap-2 mt-2">
        {/* Show Save while editing, otherwise show Edit. */}
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white shadow-md h-8 w-16 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white shadow-md h-8 w-16 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => props.onDelete(props.time)}
          className="bg-red-500 text-white shadow-md h-8 w-16 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default JournalItem;