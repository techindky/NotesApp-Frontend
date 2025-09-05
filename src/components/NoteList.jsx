import ShareBadge from "./ShareBadge";


export default function NoteList({ notes, onDelete }) {
return (
<div>
{notes.map(n => (
<div className="note" key={n.noteId}>
<strong>{n.title}</strong>
<p>{n.content}</p>
{n.publicVisible && <ShareBadge slug={n.shareId} />}
<div>
<button onClick={() => onDelete(n.noteId)}>Delete</button>
</div>
</div>
))}
</div>
);
}