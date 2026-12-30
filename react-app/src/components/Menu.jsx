// Reading guide: this module contains the Menu part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { Link } from "react-router-dom";

/**
 * The Menu component. This renders a fixed navigation bar at the top of the page with links
 * to the Home, Todo, Journal, and Timer pages.
 */
function Menu() {
  return (
    <nav className="fixed w-lg top-0 z-50 h-16 bg-slate-800 text-white shadow-lg">
      <ul className="flex flex-row justify-evenly items-center h-full">
        <li className="h-full w-full">
          <Link to="/">
            <div className="flex items-center justify-center py-2 px-8 hover:bg-slate-600 h-full">
              Home
            </div>
          </Link>
        </li>

        <li className="h-full w-full">
          <Link to="/todo">
            <div className="flex items-center justify-center py-2 px-8 hover:bg-slate-600 h-full">
              Todo
            </div>
          </Link>
        </li>

        <li className="h-full w-full">
          <Link to="/journal">
            <div className="flex items-center justify-center py-2 px-8 hover:bg-slate-600 h-full">
              Journal
            </div>
          </Link>
        </li>

        <li className="h-full w-full">
          <Link to="/timer">
            <div className="flex items-center justify-center py-2 px-8 hover:bg-slate-600 h-full">
              Timer
            </div>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Menu;