import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, Github, Grid3X3, Menu, Sparkles, X } from "lucide-react";
import CategoryFilter from "./components/CategoryFilter";
import GameCard from "./components/GameCard";
import SearchBar from "./components/SearchBar";
import { categories, games } from "./data/games";

const difficulties = ["All levels", "Easy", "Medium", "Hard"];

function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All levels");
  const [menuOpen, setMenuOpen] = useState(false);
  const searchSectionRef = useRef(null);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector('input[type="search"]')?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const filteredGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return games.filter((game) => {
      const matchesQuery =
        !normalizedQuery ||
        [game.name, game.description, game.category].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      const matchesCategory = activeCategory === "All" || game.category === activeCategory;
      const matchesDifficulty = difficulty === "All levels" || game.difficulty === difficulty;
      return matchesQuery && matchesCategory && matchesDifficulty;
    });
  }, [query, activeCategory, difficulty]);

  const resetFilters = () => {
    setQuery("");
    setActiveCategory("All");
    setDifficulty("All levels");
  };

  const scrollToGames = () => searchSectionRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Wordle Game Directory home">
          <span className="brand-mark">
            <i>W</i><i>G</i><i>D</i>
          </span>
          <span>Wordle Games</span>
        </a>

        <nav className={menuOpen ? "open" : ""} aria-label="Main navigation">
          <a href="#directory" onClick={() => setMenuOpen(false)}>Browse games</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={14} /> Your next daily obsession is here</span>
            <h1>Every kind of <em>Wordle,</em><br />all in one place.</h1>
            <p>
              A thoughtfully curated directory of word games, geography challenges,
              music quizzes, and delightfully odd daily puzzles.
            </p>
            <div className="hero-actions">
              <button className="primary-action" onClick={scrollToGames}>
                Explore {games.length} games <ArrowDown size={17} />
              </button>
              <span>No sign-up. Just play.</span>
            </div>
          </div>

          <div className="tile-art" aria-hidden="true">
            <div className="tile-row row-one">
              <span className="tile filled">P</span><span className="tile">U</span><span className="tile">Z</span>
              <span className="tile coral">Z</span><span className="tile">L</span>
            </div>
            <div className="tile-row row-two">
              <span className="tile">D</span><span className="tile filled">A</span><span className="tile">I</span>
              <span className="tile">L</span><span className="tile gold">Y</span>
            </div>
            <div className="art-note note-one">30 hand-picked games</div>
            <div className="art-note note-two">New favourites await ✦</div>
          </div>
        </section>

        <section className="directory" id="directory" ref={searchSectionRef}>
          <div className="section-heading">
            <div>
              <span className="section-kicker">THE DIRECTORY</span>
              <h2>Find your perfect puzzle</h2>
            </div>
            <p>Search by name or wander through a category. There’s something here for every kind of curious mind.</p>
          </div>

          <div className="filter-panel">
            <SearchBar value={query} onChange={setQuery} />
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          <div className="results-toolbar">
            <div className="result-count">
              <Grid3X3 size={17} />
              <strong>{filteredGames.length}</strong> {filteredGames.length === 1 ? "game" : "games"}
              {activeCategory !== "All" && <span>in {activeCategory}</span>}
            </div>
            <label>
              Difficulty
              <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                {difficulties.map((level) => <option key={level}>{level}</option>)}
              </select>
            </label>
          </div>

          {filteredGames.length ? (
            <div className="games-grid">
              {filteredGames.map((game) => <GameCard key={game.id} game={game} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-tiles"><span>?</span><span>?</span><span>?</span></div>
              <h3>No puzzles found</h3>
              <p>That combination is a little too mysterious. Try another search or clear your filters.</p>
              <button onClick={resetFilters}>Clear all filters</button>
            </div>
          )}
        </section>

        <section className="about-strip" id="about">
          <div>
            <span className="section-kicker">ONE SMALL PUZZLE AT A TIME</span>
            <h2>Made for people who say<br />“just one more.”</h2>
          </div>
          <p>
            We collect clever, independent daily games so you can spend less time hunting
            and more time puzzling. Every game opens on its creator’s website.
          </p>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark"><i>W</i><i>G</i><i>D</i></span>
          <span>Wordle Game Directory</span>
        </div>
        <p>Unofficial, fan-made, and built with admiration. We don’t host or recreate any games.</p>
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <Github size={19} />
        </a>
      </footer>
    </div>
  );
}

export default App;
