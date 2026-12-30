/**
 * NotFound component
 *
 * This component is displayed when the user visits
 * a URL that does not match any route in the app.
 */
// Reading guide: this module contains the Not Found part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
function NotFound() {
  return (
    <main className="text-center text-4xl mt-20">
      <h1>Page Not Found</h1>
    </main>
  )
}

export default NotFound