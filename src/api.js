const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api";


export async function fetchNotes() {
return fetch(`${API_BASE}/notes`).then(r => r.json());
}


export async function createNote(note) {
return fetch(`${API_BASE}/notes`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(note)
}).then(r => r.json());
}


export async function updateNote(noteId, note) {
return fetch(`${API_BASE}/notes/${noteId}`, {
method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(note)
}).then(r => r.json());
}


export async function deleteNote(noteId) {
return fetch(`${API_BASE}/notes/${noteId}`, { method: "DELETE" });
}


export async function fetchPublic(slug) {
return fetch(`${API_BASE}/notes/share/${slug}`).then(r => r.json());
}