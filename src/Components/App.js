import { useState } from "react";
import BookList from "./BookList";
import FormAddBook from "./FormAddBook";
import Header from "./Header";
import Search from "./Search";
import Stats from "./Stats";
import Filters from "./Filters";
import Sort from "./Sort";
import FormEditBook from "./FormEditBook";
import BookDetails from "./BookDetails";

import {
  BOOK_STATUS,
  STATUS_ORDER,
  normalizeBookProgress,
  getStatusFromPage,
} from "../utils/bookUtils";

const initialBooks = [
  {
    id: "1",
    title: "A Game of Thrones",
    author: "George R. R. Martin",
    status: BOOK_STATUS.READ,
    pages: 694,
    currentPage: 694,
    image: "https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg",
  },
  {
    id: "2",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    status: BOOK_STATUS.READING,
    pages: 662,
    currentPage: 380,
    image: "https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg",
  },
  {
    id: "3",
    title: "Mistborn: The Final Empire",
    author: "Brandon Sanderson",
    status: BOOK_STATUS.WANT_TO_READ,
    pages: 672,
    currentPage: 0,
    image: "https://covers.openlibrary.org/b/isbn/9780765311788-L.jpg",
  },
  {
    id: "4",
    title: "The Way of Kings",
    author: "Brandon Sanderson",
    status: BOOK_STATUS.WANT_TO_READ,
    pages: 1007,
    currentPage: 0,
    image: "https://covers.openlibrary.org/b/isbn/9780765326355-L.jpg",
  },
  {
    id: "5",
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    status: BOOK_STATUS.READ,
    pages: 310,
    currentPage: 310,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM4Sohq1kyptvgHcZwGXqqtneewc9lr1rJeOGhMg4DuA&s",
  },
  {
    id: "6",
    title: "The Fellowship of the Ring",
    author: "J. R. R. Tolkien",
    status: BOOK_STATUS.READING,
    pages: 423,
    currentPage: 150,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1-4a-QXq6JMCrso2iVZYpBIaOjaxen0G5dbV3toYqw4IcYIz2HiZLTRvbjnRfhp518_jBf_ya4EV4JTtcEs8l8g-7puNmBJVZFPVlTG8oeQ&s=10",
  },
];

export default function App() {
  const [books, setBooks] = useState(initialBooks);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("input");
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [modalType, setModalType] = useState(null);

  const selectedBook = books.find((book) => book.id === selectedBookId);

  const filteredBooks = books.filter((book) => {
    const matchesFilter = filter === "All" || book.status === filter;

    const searchText = `${book.title} ${book.author}`.toLowerCase();

    const matchesSearch = searchText.includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "input") return 0;

    if (sortBy === "status") {
      return STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    }

    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "author") {
      return a.author.localeCompare(b.author);
    }

    return 0;
  });

  const handleOpenDetails = (book) => {
    setSelectedBookId(book.id);
    setModalType("details");
  };

  const handleOpenEdit = (book) => {
    setSelectedBookId(book.id);
    setModalType("edit");
  };

  const handleCloseModal = () => {
    setSelectedBookId(null);
    setModalType(null);
  };

  const handleAddBook = (book) => {
    setBooks((books) => [...books, book]);
  };

  const handleDeleteBook = (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    setBooks((books) => books.filter((book) => book.id !== id));

    if (selectedBookId === id) {
      handleCloseModal();
    }
  };

  /*
    Status rules (single source of truth lives in bookUtils.js):

    Want to Read -> currentPage = 0
    Reading      -> 1 ... pages - 1
    Read         -> currentPage = pages
  */

  const handleChangeStatus = (id) => {
    setBooks((books) =>
      books.map((book) => {
        if (book.id !== id) return book;

        const nextStatus =
          book.status === BOOK_STATUS.WANT_TO_READ
            ? BOOK_STATUS.READING
            : book.status === BOOK_STATUS.READING
              ? BOOK_STATUS.READ
              : BOOK_STATUS.WANT_TO_READ;

        const normalized = normalizeBookProgress(nextStatus, book.pages, 1);

        return normalized ? { ...book, ...normalized } : book;
      }),
    );
  };

  const handleEditBook = (updatedBook) => {
    setBooks((books) =>
      books.map((book) => (book.id === updatedBook.id ? updatedBook : book)),
    );

    handleCloseModal();
  };

  const handleUpdateProgress = (id, currentPage) => {
    const page = Number(currentPage);

    if (!Number.isInteger(page)) return;

    setBooks((books) =>
      books.map((book) => {
        if (book.id !== id) return book;

        const status = getStatusFromPage(page, book.pages);
        const normalized = normalizeBookProgress(status, book.pages, page);

        return normalized ? { ...book, ...normalized } : book;
      }),
    );
  };

  return (
    <div className="app">
      <div className="container">
        <Header />

        <Search searchQuery={searchQuery} onSearch={setSearchQuery} />

        <div className="library-controls">
          <Filters filter={filter} onFilter={setFilter} />

          <Sort sortBy={sortBy} onSort={setSortBy} />
        </div>

        <FormAddBook onAddBook={handleAddBook} />

        <BookList
          books={sortedBooks}
          onDeleteBook={handleDeleteBook}
          onChangeStatus={handleChangeStatus}
          onEditBook={handleOpenEdit}
          onSelectBook={handleOpenDetails}
        />

        {selectedBook && modalType === "edit" && (
          <FormEditBook
            book={selectedBook}
            onEditBook={handleEditBook}
            onCancel={handleCloseModal}
          />
        )}

        {selectedBook && modalType === "details" && (
          <BookDetails
            book={selectedBook}
            onClose={handleCloseModal}
            onEdit={() => handleOpenEdit(selectedBook)}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        <Stats books={books} />
      </div>
    </div>
  );
}
