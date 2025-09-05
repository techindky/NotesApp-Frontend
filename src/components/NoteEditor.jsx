import { useState } from "react";


export default function NoteEditor({ onSave }) {
const [title, setTitle] = useState("");
const [content, setContent] = useState("");
const [pub, setPub] = useState(false);


function submit() {
onSave({ title, content, publicVisible: pub });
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
<button onClick={submit}>Save</button>
</div>
);
}