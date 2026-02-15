import { useEffect, useState } from "react";

export default function AdminPanel({ onLogout }) {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const API = "http://127.0.0.1:5000/books";

  const fetchBooks = () => {
    fetch(API)
      .then(res => res.json())
      .then(setBooks);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = () => {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author, category })
    }).then(() => {
      fetchBooks();
      setTitle(""); setAuthor(""); setCategory("");
    });
  };

  const deleteBook = async (i) => {
    try {
      const res = await fetch(`http://127.0.0.1:5000/books/${i}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      fetchBooks();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Panel</h2>
      <button onClick={onLogout}>Logout</button>

      <h3>Add Book</h3>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
      <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
      <button onClick={addBook}>Add</button>

      <h3>All Books</h3>
      <ul>
        {books.map((b, i) => (
          <li key={i}>
            {b.title} - {b.author} - {b.category}

            {b.borrowed_by ? (
              <p style={{ color: "red" }}>
                Borrowed by: {b.borrowed_by}
              </p>
            ) : (
              <p style={{ color: "green" }}>Available</p>
            )}

            <button onClick={() => deleteBook(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
