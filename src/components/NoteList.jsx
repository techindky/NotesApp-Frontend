export default function NoteList({ notes, onDelete, onEdit }) {
  return (
    <div>
      {notes.map(n => (
        <div className="note" key={n.noteId}>
          <strong>{n.title}</strong>
          <p>{n.content}</p>
          {n.publicVisible && <a href={`/share/${n.shareId}`} target="_blank" rel="noopener noreferrer">Share Link</a>}
          <div>
            <button onClick={() => onEdit(n)}>Edit</button>
            <button onClick={() => onDelete(n.noteId)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
