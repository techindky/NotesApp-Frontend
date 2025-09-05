import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { fetchNotes, createNote, updateNote, deleteNote } from "./api";
import NoteList from "./components/NoteList";
import NoteEditor from "./components/NoteEditor";
import PublicNote from "./pages/PublicPage";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null); // NEW

  useEffect(() => {
    fetchNotes().then(setNotes);
  }, []);

  async function handleSave(note) {
    if (note.noteId) {
      const updated = await updateNote(note.noteId, note);
      setNotes(notes.map(n => n.noteId === note.noteId ? updated : n));
    } else {
      const newNote = await createNote(note);
      setNotes([...notes, newNote]);
    }
    setEditingNote(null); // reset after save
  }

  async function handleDelete(noteId) {
    await deleteNote(noteId);
    setNotes(notes.filter(n => n.noteId !== noteId));
  }

  return (
    <div className="container">
      <h1>Notes</h1>
      <Link to="/">Home</Link>
      <Routes>
        <Route path="/" element={<>
          <NoteEditor onSave={handleSave} note={editingNote} />
          <NoteList notes={notes} onDelete={handleDelete} onEdit={setEditingNote} />
        </>} />
        <Route path="/share/:slug" element={<PublicNote />} />
      </Routes>
    </div>
  );
}
