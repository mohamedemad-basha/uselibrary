import { getStatusClass } from "../utils/bookUtils";

export default function Book({
  book,
  onDeleteBook,
  onChangeStatus,
  onEditBook,
  onSelectBook,
}) {
  return (
    <li className="book">
      <img
        src={book.image}
        alt={`Cover of ${book.title}`}
        onClick={() => onSelectBook(book)}
        className="book-cover"
      />

      <div className="book-info">
        <h3 className="book-title" onClick={() => onSelectBook(book)}>
          {book.title}
        </h3>

        <p className="book-author">{book.author}</p>

        <span className={`book-status ${getStatusClass(book.status)}`}>
          {book.status}
        </span>

        <div className="book-actions">
          <button
            type="button"
            className="btn-status"
            onClick={() => onChangeStatus(book.id)}
          >
            Change status
          </button>

          <button
            type="button"
            className="btn-edit"
            onClick={() => onEditBook(book)}
          >
            Edit
          </button>

          <button
            type="button"
            className="btn-delete"
            onClick={() => onDeleteBook(book.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
