// Reading guide: this module contains the Todo part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import Header from "../components/Header";

/**
 * The Todo page component.
 *
 * The todo state is stored in App.jsx and passed into this component
 * using props. This prevents the todo list from being deleted when the user
 * navigates to another page.
 */
function Todo(props) {
  // This state controls which todo items are displayed.
  // It is a controlled component because the select value is linked to this state.
  const [selected, setSelected] = useState("all");

  // Add a new todo to the list.
function addTodo(text) {
  const updatedTodos = [...props.todos, { time: Date.now(), text: text, completed: false }]
  props.setTodos(updatedTodos);
  // Convert this value into JSON text for storage or transmission.
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
}
 
// Toggle the completed status of a todo.
function toggleTodo(time) {
  const updatedTodos = props.todos.map(
      function (todo) {
        return todo.time === time ? { ...todo, completed: !todo.completed } : todo;
      }
    )
  props.setTodos(updatedTodos);
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
}
 
// Delete a todo from the list.
function deleteTodo(time) {
  const updatedTodos = props.todos.filter(
    function (todo) {
      return todo.time !== time;
    }
  )
  props.setTodos(updatedTodos);
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
}
// Edit the text of an existing todo.
function editTodo(time, newText) {
  const updatedTodos = props.todos.map(function (todo) {
    return todo.time === time
      ? { ...todo, text: newText }
      : todo;
  });

  props.setTodos(updatedTodos);
  localStorage.setItem("todos", JSON.stringify(updatedTodos));
}
  // Update the selected filter when the user changes the dropdown.
  function handleSelected(e) {
    setSelected(e.target.value);
  }

  return (
    <div className="container mx-auto p-4">
      <Header title="Todo" />

      <TodoForm handleAdd={addTodo} />

      <select
        className="mb-4 border rounded px-2 py-1"
        onChange={handleSelected}
        value={selected}
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>

      <TodoList
        todos={props.todos}
        handleToggle={toggleTodo}
        handleDelete={deleteTodo}
        handleEdit={editTodo}
        selected={selected}
      />
    </div>
  );
}

export default Todo;