import { useEffect, useState } from "react";
import {
  BOOK_STATUS,
  normalizeBookProgress,
  isValidBookData,
} from "../utils/bookUtils";

export default function FormEditBook({ book, onEditBook, onCancel }) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [image, setImage] = useState(book.image);
  const [pages, setPages] = useState(String(book.pages));
  const [status, setStatus] = useState(book.status);
  const [currentPage, setCurrentPage] = useState(String(book.currentPage));

  useEffect(() => {
    setTitle(book.title);
    setAuthor(book.author);
    setImage(book.image);
    setPages(String(book.pages));
    setStatus(book.status);
    setCurrentPage(String(book.currentPage));
  }, [book]);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;

    setStatus(newStatus);

    if (newStatus === BOOK_STATUS.WANT_TO_READ) {
      setCurrentPage("0");
    }

    if (newStatus === BOOK_STATUS.READ) {
      setCurrentPage(pages);
    }

    if (newStatus === BOOK_STATUS.READING) {
      setCurrentPage(
        book.status === BOOK_STATUS.READING ? String(book.currentPage) : "1",
      );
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

    const progress = normalizeBookProgress(status, pages, currentPage);

    if (!progress) return;

    onEditBook({
      ...book,
      title: title.trim(),
      author: author.trim(),
      image: image.trim(),
      ...progress,
    });
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <section className="edit-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onCancel}
          aria-label="Close edit book form"
        >
          ×
        </button>

        <div className="form-header">
          <h2>Edit book</h2>
          <p>Update your book information</p>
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
            placeholder="Total pages"
            value={pages}
            onChange={(e) => setPages(e.target.value)}
          />

          <select value={status} onChange={handleStatusChange}>
            <option value={BOOK_STATUS.WANT_TO_READ}>Want to Read</option>

            <option
              value={BOOK_STATUS.READING}
              disabled={!(Number(pages) >= 2)}
            >
              Reading
            </option>

            <option value={BOOK_STATUS.READ}>Read</option>
          </select>

          {status === BOOK_STATUS.READING && (
            <input
              type="number"
              placeholder="Current page"
              value={currentPage}
              onChange={(e) => setCurrentPage(e.target.value)}
            />
          )}

          <div className="edit-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Cancel
            </button>

            <button type="submit" className="btn-save">
              Save Changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
