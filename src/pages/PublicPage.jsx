import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchPublic } from "../api";


export default function PublicNote() {
const { slug } = useParams();
const [note, setNote] = useState(null);


useEffect(() => {
fetchPublic(slug).then(setNote);
}, [slug]);


if (!note) return <p>Loading...</p>;


return (
<div className="note">
<h2>{note.title}</h2>
<p>{note.content}</p>
</div>
);
}