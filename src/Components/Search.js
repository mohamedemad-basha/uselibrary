export default function Search({ searchQuery, onSearch }) {
  return (
    <div className="search">
      <span className="search-icon">⌕</span>

      <input
        placeholder="Search books..."
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
