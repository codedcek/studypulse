/**
 * The Header component. This renders a header with a title. It receives the title as 
 * a prop and displays it in a styled header element.
 * 
 * Expected props:
 * - title: A string that represents the title to be displayed in the header. 
 */
// Reading guide: this module contains the Header part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
function Header(props) {
    return (
        <header className="mt-20 mb-10">
            <h1 className="text-2xl font-mono text-center">
                {props.title}
            </h1>
        </header>
    );
}

export default Header