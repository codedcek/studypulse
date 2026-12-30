// Reading guide: this module contains the Todo Item part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";

/**
 * The TodoItem component that renders a single todo item in the list.
 * It displays the todo text and a checkbox to indicate its completion status.
 * It also provides edit and delete buttons.
 */
function TodoItem(props) {
  // Controls whether this todo is currently being edited.
  const [isEditing, setIsEditing] = useState(false);

  // Stores the edited text while the user types.
  const [editText, setEditText] = useState(props.todo.text);

  // Save the edited todo text.
  function handleSave() {
    const trimmed = editText.trim();

    if (!trimmed) return;

    props.handleEdit(props.todo.time, trimmed);
    setIsEditing(false);
  }

  return (
    <li className="flex justify-between gap-2 mb-4 w-full">
      <div className="flex items-center gap-4 flex-1">
        <input
          type="checkbox"
          checked={props.todo.completed}
          onChange={() => props.handleToggle(props.todo.time)}
          className="form-checkbox h-5 w-5 shrink-0"
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="border rounded px-2 py-1 flex-1"
          />
        ) : (
          <span
            className={
              props.todo.completed ? "line-through text-gray-500" : "text-slate-800"
            }
          >
            {props.todo.text}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white shadow-md hover:bg-green-700 h-12 w-20 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white shadow-md hover:bg-blue-700 h-12 w-20 rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => props.handleDelete(props.todo.time)}
          className="bg-red-400 text-white shadow-md hover:bg-red-700 h-12 w-20 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;