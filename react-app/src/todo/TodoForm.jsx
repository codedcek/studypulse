// Reading guide: this module contains the Todo Form part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";

/**
 * The TodoForm component that provides a form for users to add new todos to the list.
 * It maintains the state of the input text and calls the handleAdd function passed in 
 * through props to add a new todo when the form is submitted. The input field is 
 * cleared after adding a new todo.
 */
function TodoForm(props) {
    const [text, setText] = useState("");

    // Handle the add button click to add a new todo.
    function handleSubmit() {
        // Trim any leading or trailing whitespace from the input text.
        const trimmed = text.trim();
        // If the trimmed text is empty, do not add a new todo.
        if (!trimmed) return;
        // Call the handleAdd function passed in through props to add the new todo.
        props.handleAdd(trimmed);
        // Clear the input field after adding the todo.
        setText("");
    }

    return (
        <div className="flex gap-2 mb-4">
            <input
                type="text"
                value={text}
                maxLength="100"
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new todo..."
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

export default TodoForm;