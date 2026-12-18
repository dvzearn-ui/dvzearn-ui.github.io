import { useState } from "react";
import { playBubblePop } from "./sfx";

const COLS = 10;
const ROWS = 8;
const TOTAL = COLS * ROWS;

const newSheet = () => Array.from({ length: TOTAL }, () => false);

export default function BubbleWrap() {
  const [popped, setPopped] = useState(newSheet);
  const count = popped.filter(Boolean).length;

  const pop = (index) => {
    if (popped[index]) return;
    playBubblePop();
    setPopped((sheet) => {
      const next = [...sheet];
      next[index] = true;
      return next;
    });
  };

  return (
    <div className="game-bubbles">
      <p className="game-score">
        Popped: <strong>{count}</strong> / {TOTAL}
      </p>
      <div
        className="bubble-grid"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
      >
        {popped.map((done, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Bubble ${index + 1}`}
            className={done ? "bubble popped" : "bubble"}
            onClick={() => pop(index)}
            disabled={done}
          />
        ))}
      </div>
      <p className="game-message" role="status">
        {count === TOTAL
          ? "You popped them all. A productive day, by some definition."
          : "Pop them. No score, no skill, no point. That's the point."}
      </p>
      <div className="game-actions">
        <button type="button" className="btn-secondary" onClick={() => setPopped(newSheet())}>
          New sheet
        </button>
      </div>
    </div>
  );
}
