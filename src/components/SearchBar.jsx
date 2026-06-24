import React from "react";
import { Search, X } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrap">
      <Search size={20} aria-hidden="true" />
      <input
        type="search"
        placeholder="Search games, categories, or descriptions..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search games"
      />
      {value && (
        <button className="clear-search" onClick={() => onChange("")} aria-label="Clear search">
          <X size={17} />
        </button>
      )}
      <span className="search-key" aria-hidden="true">⌘ K</span>
    </div>
  );
}

export default SearchBar;
