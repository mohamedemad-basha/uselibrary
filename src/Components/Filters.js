import Filter from "./Filter";
import { BOOK_STATUS } from "../utils/bookUtils";

const filters = [
  "All",
  BOOK_STATUS.WANT_TO_READ,
  BOOK_STATUS.READING,
  BOOK_STATUS.READ,
];

export default function Filters({ filter, onFilter }) {
  return (
    <div className="filters">
      {filters.map((filterName) => (
        <Filter key={filterName} filter={filter} onFilter={onFilter}>
          {filterName}
        </Filter>
      ))}
    </div>
  );
}
