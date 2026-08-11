import Book from "./Book.js";

export default function BookList({
  books,
  onDeleteBook,
  onChangeStatus,
  onEditBook,
  onSelectBook,
}) {
  if (books.length === 0) {
    return (
      <div className="empty">
        <div className="empty-icon">📚</div>
        <h3>No books found</h3>
        <p>Your next favorite book is waiting to be discovered.</p>
      </div>
    );
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <Book
          key={book.id}
          book={book}
          onDeleteBook={onDeleteBook}
          onChangeStatus={onChangeStatus}
          onEditBook={onEditBook}
          onSelectBook={onSelectBook}
        />
      ))}
    </ul>
  );
}
