export default function Filter({ filter, onFilter, children }) {
  return (
    <button
      className={filter === children ? "filter-btn active" : "filter-btn"}
      onClick={() => onFilter(children)}
    >
      {children}
    </button>
  );
}
