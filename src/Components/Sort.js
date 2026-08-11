export default function Sort({ sortBy, onSort }) {
  return (
    <div className="sort">
      <label htmlFor="sort">Sort by:</label>

      <select id="sort" value={sortBy} onChange={(e) => onSort(e.target.value)}>
        <option value="input">Input</option>
        <option value="title">Title</option>
        <option value="author">Author</option>
        <option value="status">Status</option>
      </select>
    </div>
  );
}
