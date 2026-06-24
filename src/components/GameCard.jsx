import React from "react";
import { ArrowUpRight, Globe2, Hash, Map, Music2, Puzzle, Trophy, Tv2, Languages, Smile } from "lucide-react";

const categoryMeta = {
  "Classic Wordle": { icon: Hash, tone: "sage" },
  Geography: { icon: Map, tone: "blue" },
  Music: { icon: Music2, tone: "violet" },
  "Movies & TV": { icon: Tv2, tone: "rose" },
  Sports: { icon: Trophy, tone: "orange" },
  "Numbers & Math": { icon: Hash, tone: "yellow" },
  Languages: { icon: Languages, tone: "teal" },
  "Weird & Funny": { icon: Smile, tone: "pink" },
  "Daily Puzzles": { icon: Puzzle, tone: "indigo" },
};

function GameCard({ game }) {
  const meta = categoryMeta[game.category] || { icon: Globe2, tone: "sage" };
  const Icon = meta.icon;

  return (
    <article className={`game-card tone-${meta.tone}`}>
      <div className="card-top">
        <div className="game-icon" aria-hidden="true">
          <Icon size={23} strokeWidth={1.8} />
        </div>
        {game.featured && <span className="featured-label">Popular</span>}
      </div>

      <div className="card-copy">
        <h3>{game.name}</h3>
        <p>{game.description}</p>
      </div>

      <div className="card-footer">
        <div className="tags">
          <span className="tag category-tag">{game.category}</span>
          <span className={`tag difficulty-${game.difficulty.toLowerCase()}`}>
            <i aria-hidden="true" /> {game.difficulty}
          </span>
        </div>
        <a
          className="play-button"
          href={game.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Play ${game.name} — opens in a new tab`}
        >
          Play <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

export default GameCard;
