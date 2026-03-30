import React, { useEffect, useState } from "react";
import axios from "axios";

const BookLibrary = ({ user }) => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    // Fetch all books from backend
    axios.get("http://localhost:8080/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, {user?.username}</h1>
      <h2>Available Books</h2>
      <ul>
        {books.map(book => (
          <li key={book.bookId}>
            <b>{book.title}</b> by {book.authorName} - {book.category}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookLibrary;