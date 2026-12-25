import { SearchBar } from "./SearchBar";
import { Link } from "react-router-dom";

export function Header({ searchQuery, onSearchChange }) {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link to="/" style={{ textDecoration: "none", color: "black" }}>
        <h2>Countries Explorer</h2>
      </Link>
      <nav>
        <span style={{ marginRight: "15px" }}>Home</span>
        <span>Explore</span>
      </nav>
      <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />
    </header>
  );
}