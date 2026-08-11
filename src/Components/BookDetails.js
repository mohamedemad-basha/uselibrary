import { useEffect, useState } from "react";
import { getStatusClass, getProgress } from "../utils/bookUtils";

export default function BookDetails({
  book,
  onClose,
  onEdit,
  onUpdateProgress,
}) {
  const [pageInput, setPageInput] = useState(String(book.currentPage));

  useEffect(() => {
    setPageInput(String(book.currentPage));
  }, [book.currentPage]);

  const progress = getProgress(book.currentPage, book.pages);

  const updatePage = (value) => {
    const page = Number(value);

    if (!Number.isInteger(page)) return;

    const safePage = Math.min(Math.max(page, 0), book.pages);

    setPageInput(String(safePage));

    onUpdateProgress(book.id, safePage);
  };

  const handlePageChange = (e) => {
    const value = e.target.value;

    setPageInput(value);

    if (value === "") return;

    updatePage(value);
  };

  const handlePageBlur = () => {
    if (pageInput === "") {
      setPageInput(String(book.currentPage));
      return;
    }

    updatePage(pageInput);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section className="details-modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close book details"
        >
          ×
        </button>

        <div className="details-cover">
          <img src={book.image} alt={book.title} />
        </div>

        <div className="details-content">
          <span className={`book-status ${getStatusClass(book.status)}`}>
            {book.status}
          </span>

          <h2>{book.title}</h2>

          <p className="details-author">
            <span>by</span> {book.author}
          </p>

          <div className="details-divider" />

          <div className="details-info">
            <div className="details-info-item">
              <span className="details-info-label">Reading status</span>

              <span className="details-info-value">{book.status}</span>
            </div>

            <div className="details-info-item">
              <span className="details-info-label">Pages</span>

              <span className="details-info-value">
                {book.currentPage} / {book.pages}
              </span>
            </div>
          </div>

          <div className="details-progress">
            <div className="details-progress-header">
              <span>Reading progress</span>

              <strong>{progress}%</strong>
            </div>

            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="current-page">
              <label htmlFor={`current-page-${book.id}`}>Current page</label>

              <div className="page-input">
                <input
                  id={`current-page-${book.id}`}
                  type="number"
                  min="0"
                  max={book.pages}
                  value={pageInput}
                  onChange={handlePageChange}
                  onBlur={handlePageBlur}
                />

                <span>/ {book.pages}</span>
              </div>
            </div>
          </div>

          <div className="details-actions">
            <button className="btn-edit" onClick={onEdit}>
              Edit Book
            </button>

            <button className="btn-cancel" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
