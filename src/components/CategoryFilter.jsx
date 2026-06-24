import React from "react";
const categoryIcons = {
  All: "✦",
  "Classic Wordle": "Aa",
  Geography: "◎",
  Music: "♫",
  "Movies & TV": "▶",
  Sports: "◉",
  "Numbers & Math": "±",
  Languages: "文",
  "Weird & Funny": "☺",
  "Daily Puzzles": "◇",
};

function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="category-scroller" aria-label="Filter games by category">
      {["All", ...categories].map((category) => (
        <button
          key={category}
          className={`category-button ${activeCategory === category ? "active" : ""}`}
          onClick={() => onChange(category)}
          aria-pressed={activeCategory === category}
        >
          <span className="category-icon">{categoryIcons[category]}</span>
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
