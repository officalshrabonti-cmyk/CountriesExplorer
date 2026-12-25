export function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search countries..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />
      {searchQuery && <button onClick={() => onSearchChange("")}>Clear</button>}
    </div>
  );
}