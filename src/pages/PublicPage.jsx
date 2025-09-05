import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPublic } from "../api";


export default function PublicNote() {
  const { slug } = useParams();
  const [note, setNote] = useState(null);

  useEffect(() => {
    fetchPublic(slug).then(setNote);
  }, [slug]);

  if (!note) return <p className="loading">Loading...</p>;

  function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!");
  }

  return (
    <div className="public-container">
      <div className="public-card">
        <h2 className="public-title">{note.title}</h2>
        <p className="public-content">{note.content}</p>
        <div className="public-actions">
          <button className="public-btn" onClick={copyLink}>Copy Link</button>
          <Link to="/" className="public-btn">Back Home</Link>
        </div>
      </div>
    </div>
  );
}
