// Reading guide: this module contains the Journal part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import Header from "../components/Header";
import JournalForm from "./JournalForm";
import JournalItem from "./JournalItem";
import { useState } from "react";

/**
 * 
 *
 * The journal state is stored in App.jsx and passed into this component
 * using props. This prevents journal entries from disappearing when the
 * user navigates away from the Journal page.
 */
function Journal(props) {
 
 
  // State for the search term entered by the user.
  const [search, setSearch] = useState("");

  // Add a new journal entry to the list.
  function addJournalEntry(text) {
    const updatedJournal = [
      ...props.journal,
      { time: Date.now(), text: text },
    ];

    props.setJournal(updatedJournal);
    // Convert this value into JSON text for storage or transmission.
    localStorage.setItem("journal", JSON.stringify(updatedJournal));
  }
  // Edit the text of an existing journal entry.
  function editJournal(time, newText) {
    const updatedJournal = props.journal.map(function (entry) {
      return entry.time === time
        ? { ...entry, text: newText }
        : entry;
    });

    props.setJournal(updatedJournal);
    localStorage.setItem("journal", JSON.stringify(updatedJournal));
  }

  // Delete a journal entry from the list.
  function deleteJournal(time) {
    const updatedJournal = props.journal.filter(function (entry) {
      return entry.time !== time;
    });

    props.setJournal(updatedJournal);
    localStorage.setItem("journal", JSON.stringify(updatedJournal));
  }

  // The search term has been added as a prop
  const journalJSX = props.journal.map(
    function (entry) {
      return <JournalItem key={entry.time} text={entry.text} time={entry.time} onDelete={deleteJournal} onEdit={editJournal} search={search} />
    }
  )
 
 
  // An input field has been added to allow the user to enter a search term, 
  return (
    <div className="container mx-auto p-4">
      <Header title="Journal" />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search entries..."
        className="border rounded px-2 py-1 w-full mb-4"
      />
      <JournalForm addJournalEntry={addJournalEntry} />
      {props.journal.length === 0 ? (
        <p className="border rounded p-3 text-slate-500">
          No journal entries yet. Add one above.
        </p>
      ) : (
        <ul className="max-h-[500px] overflow-y-auto border rounded p-2">
          {journalJSX}
        </ul>
      )}
    </div>
  );
}
 
 
export default Journal;