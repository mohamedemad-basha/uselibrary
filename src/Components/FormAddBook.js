import { useState } from "react";
import {
  BOOK_STATUS,
  normalizeBookProgress,
  isValidBookData,
} from "../utils/bookUtils";

export default function FormAddBook({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");
  const [readingStat, setReadingStat] = useState(BOOK_STATUS.WANT_TO_READ);
  const [totalPages, setTotalPages] = useState("");
  const [currentPage, setCurrentPage] = useState("");

  const pages = Number(totalPages);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;

    setReadingStat(newStatus);

    if (newStatus === BOOK_STATUS.WANT_TO_READ) {
      setCurrentPage("0");
    }

    if (newStatus === BOOK_STATUS.READ) {
      setCurrentPage(totalPages);
    }

    if (newStatus === BOOK_STATUS.READING) {
      setCurrentPage("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookData = {
      title,
      author,
      image,
      pages,
    };

    if (!isValidBookData(bookData)) return;

    const progress = normalizeBookProgress(
      readingStat,
      pages,
      readingStat === BOOK_STATUS.READING ? currentPage : 0,
    );

    if (!progress) return;

    const newBook = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim(),
      image: image.trim(),
      ...progress,
    };

    onAddBook(newBook);

    setTitle("");
    setAuthor("");
    setImage("");
    setReadingStat(BOOK_STATUS.WANT_TO_READ);
    setTotalPages("");
    setCurrentPage("");
  };

  return (
    <section className="form-add-book">
      <div className="form-header">
        <h2>Add a new book</h2>
        <p>Build your own personal library</p>
      </div>

      <form className="form-row" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Book author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="url"
          placeholder="Cover image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <input
          type="number"
          min="1"
          step="1"
          placeholder="Total pages"
          value={totalPages}
          onChange={(e) => setTotalPages(e.target.value)}
        />

        <select value={readingStat} onChange={handleStatusChange}>
          <option value={BOOK_STATUS.WANT_TO_READ}>Want to Read</option>

          <option value={BOOK_STATUS.READING} disabled={!(pages >= 2)}>
            Reading
          </option>

          <option value={BOOK_STATUS.READ}>Read</option>
        </select>

        {readingStat === BOOK_STATUS.READING && (
          <input
            type="number"
            step="1"
            placeholder="Current page"
            value={currentPage}
            onChange={(e) => setCurrentPage(e.target.value)}
          />
        )}

        <button type="submit">Add Book</button>
      </form>
    </section>
  );
}
