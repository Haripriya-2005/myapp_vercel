import { useState } from "react";
import axios from "axios";

function SearchBook() {
  const [title, setTitle] = useState("");
  const [books, setBooks] = useState([]);

  const search = async () => {
    if (!title.trim()) {
      alert("Enter a book title to search");
      return; // ✅ IMPORTANT (you missed this)
    }

    try {
      const res = await axios.get(
        `http://localhost:8080/book/search?title=${encodeURIComponent(title)}`
      );
      setBooks(res.data);
    } catch (err) {
      console.error("Error searching books:", err);
    }
  };

  return (
    <>
      <h2>Search Book</h2>

      <input
        type="text"
        placeholder="Enter book title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={search}>Search</button>

      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        books.map((b) => (
          <div key={b.id}>
            <b>{b.title}</b> - {b.author} | {b.category} | ₹{b.price}
            
            {/* ✅ OPEN BOOK LINK */}
            <br />
            <a href={b.bookLink} target="_blank" rel="noreferrer">
              📖 Open Book
            </a>

            <hr />
          </div>
        ))
      )}
    </>
  );
}

export default SearchBook;