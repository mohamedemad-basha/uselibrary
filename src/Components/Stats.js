import Stat from "./Stat";
import { BOOK_STATUS } from "../utils/bookUtils";

export default function Stats({ books }) {
  const totalBooks = books.length;

  const read = books.filter((book) => book.status === BOOK_STATUS.READ).length;

  const reading = books.filter(
    (book) => book.status === BOOK_STATUS.READING,
  ).length;

  const wantToRead = books.filter(
    (book) => book.status === BOOK_STATUS.WANT_TO_READ,
  ).length;

  return (
    <div className="stats">
      <Stat statNumber={totalBooks}>Total Books</Stat>

      <Stat statNumber={read}>Read</Stat>

      <Stat statNumber={reading}>Reading</Stat>

      <Stat statNumber={wantToRead}>Want to Read</Stat>
    </div>
  );
}
