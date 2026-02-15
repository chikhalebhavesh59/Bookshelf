import { useEffect, useState } from "react";

export default function BookList({ user }) {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await fetch("http://127.0.0.1:5000/books");
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

const borrowBook = async (index) => {
  await fetch(`http://127.0.0.1:5000/borrow/${index}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: user.username }) // 👈 important
  });

  fetchBooks(); // refresh list
};


  const returnBook = async (i) => {
    await fetch(`http://127.0.0.1:5000/return/${i}`, {
      method: "POST"
    });
    fetchBooks();
  };
  



  return (
    <div>
      <h2>Books</h2>

    {books.map((b, i) => (
        <div key={i} className="book-card">
        <h3>{b.title}</h3>
        <p><b>Author:</b> {b.author}</p>
        <p><b>Category:</b> {b.category}</p>

    {b.borrowed_by ? (
  <>
    <p style={{ color: "red" }}>
      Borrowed by: {b.borrowed_by}
    </p>
    <button onClick={() => returnBook(i)}>Return</button>
  </>
) : (
  <>
    <p style={{ color: "green" }}>Available</p>
    <button onClick={() => borrowBook(i)}>Borrow</button>
  </>
)}
  </div>
))}
</div>
);
}
