export default function NoteList({ notes, onDelete, onEdit }) {
  return (
    <div>
      {notes.map(n => (
        <div className="note" key={n.id}>
          <strong>{n.title}</strong>
          <p>{n.content}</p>
          {n.publicVisible && <a href={`/share/${n.shareSlug}`} target="_blank" rel="noopener noreferrer">Share Link</a>}
          <div>
            <button onClick={() => onEdit(n)}>Edit</button>
            <button onClick={() => onDelete(n.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
