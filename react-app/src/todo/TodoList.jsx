// Reading guide: this module contains the Todo List part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import TodoItem from "./TodoItem";

/**
 * The TodoList component that renders a list of todo items. It receives the list of todos 
 * and the functions to toggle and delete todos as props. If there are no todos, it 
 * displays a message prompting the user to add some todos.
 */
function TodoList(props) {
    if (props.todos.length === 0) {
        return <p>No todos yet. Add one above!</p>;
    }

    const todos = props.todos.map(
        function (todo) {
            if (props.selected === "active" && todo.completed) {
                return null;
            }
            if (props.selected === "completed" && !todo.completed) {
                return null;
            }
            return (
                <TodoItem
                    key={todo.time}
                    todo={todo}
                    handleToggle={props.handleToggle}
                    handleDelete={props.handleDelete}
                    handleEdit={props.handleEdit}
                />
            );
        }
    );

    return (
        <ul>
            {todos}
        </ul>
    );
}

export default TodoList;