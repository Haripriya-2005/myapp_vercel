import { useEffect, useState } from "react";
import axios from "axios";

function ViewBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:8080/book/all");
        setBooks(res.data);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };

    fetchBooks();
  }, []);

  return (
    <>
      <h2>All Books</h2>

      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        books.map((b) => (
          <div key={b.id}>
            <b>{b.title}</b> - {b.author} | {b.category} | ₹{b.price}
          </div>
        ))
      )}
    </>
  );
}

export default ViewBooks;