import { useState, useEffect } from "react";

export default function NoteEditor({ onSave, note }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [pub, setPub] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setPub(note.publicVisible);
    }
  }, [note]);

  function submit() {
    const payload = note ? { ...note, title, content, publicVisible: pub } : { title, content, publicVisible: pub };
    onSave(payload);
    setTitle("");
    setContent("");
    setPub(false);
  }

  return (
    <div>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
      <label>
        <input type="checkbox" checked={pub} onChange={e => setPub(e.target.checked)} /> Make Public
      </label>
      <button onClick={submit}>{note ? "Update" : "Save"}</button>
    </div>
  );
}
