import { useState } from "react";
import axios from "axios";

function UpdateBook() {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  
  // ✅ NEW STATE
  const [bookLink, setBookLink] = useState("");

  const update = async () => {
    if (!id) {
      alert("Enter book ID to update");
      return;
    }

    try {
      await axios.put(`http://localhost:8080/book/update/${id}`, {
        title,
        author,
        category,
        price: Number(price),

        // ✅ SEND LINK TO BACKEND
        bookLink
      });

      alert("Book updated successfully");
    } catch (err) {
      console.error("Error updating book:", err);
      alert("Failed to update book");
    }
  };

  return (
    <>
      <h2>Update Book</h2>

      <input
        type="number"
        placeholder="Book ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      {/* ✅ NEW INPUT FIELD */}
      <input
        type="text"
        placeholder="Book Link (PDF URL)"
        value={bookLink}
        onChange={(e) => setBookLink(e.target.value)}
      />

      <button onClick={update}>Update Book</button>
    </>
  );
}

export default UpdateBook;