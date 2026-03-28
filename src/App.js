import { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // 📥 Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // 💾 Save notes to localStorage
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes]);

  // ➕ Add / ✏️ Update note
  const addNote = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editId ? { ...note, text: input } : note
      );

      setNotes(updatedNotes);
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        text: input
      };

      setNotes([...notes, newNote]);
    }

    setInput("");
  };

  // ❌ Delete note
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  // ✏️ Start editing
  const startEdit = (note) => {
    setInput(note.text);
    setEditId(note.id);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Notes App</h1>

      <input
        type="text"
        placeholder="Write a note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px"
        }}
      />

      <button
        onClick={addNote}
        style={{
          padding: "10px 15px",
          cursor: "pointer"
        }}
      >
        {editId !== null ? "Update" : "Add"}
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {notes.map((note) => (
          <li
            key={note.id}
            style={{
              background: "#f4f4f4",
              margin: "10px auto",
              padding: "10px",
              width: "300px",
              display: "flex",
              justifyContent: "space-between",
              borderRadius: "5px"
            }}
          >
            {note.text}

            <div>
              <button onClick={() => startEdit(note)}>✏️</button>
              <button onClick={() => deleteNote(note.id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;