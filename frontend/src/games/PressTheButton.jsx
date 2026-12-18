import { useState } from "react";
import { playButtonDodge, playButtonPress, playReset } from "./sfx";

const MESSAGES = [
  "Do not press this button.",
  "You pressed it.",
  "Okay, once is funny.",
  "Please stop.",
  "I have a family.",
  "That was your last warning.",
  "The button is now emotionally attached to you.",
  "Nothing good happens after this press.",
  "You're making the button nervous.",
  "The button has started therapy.",
  "Fine. Press it. See if I care.",
  "I'm not angry. I'm disappointed.",
  "Somewhere, a rubber duck just sighed.",
  "This is why we can't have nice things.",
  "The button is calling your mother.",
];

const BUTTON_LABELS = ["DO NOT PRESS", "PRESS", "STOP", "WHY", "PLEASE"];

export default function PressTheButton() {
  const [presses, setPresses] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const message = MESSAGES[Math.min(presses, MESSAGES.length - 1)];
  const label = BUTTON_LABELS[Math.min(Math.floor(presses / 4), BUTTON_LABELS.length - 1)];
  const scale = Math.max(1 - presses * 0.025, 0.7);
  const startsDodging = presses >= 8;

  const handleHover = () => {
    // After enough presses the button gets shy and tries to escape.
    if (!startsDodging || Math.random() > 0.45) return;
    playButtonDodge();
    const range = Math.min(24 + presses * 3, 110);
    setOffset({
      x: (Math.random() - 0.5) * range,
      y: (Math.random() - 0.5) * range,
    });
  };

  const reset = () => {
    playReset();
    setPresses(0);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="game-press">
      <p className="game-score">
        Presses: <strong>{presses}</strong>
      </p>
      <button
        type="button"
        className="big-red-button"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        onMouseEnter={handleHover}
        onClick={() => {
          playButtonPress(presses);
          setPresses((count) => count + 1);
          setOffset({ x: 0, y: 0 });
        }}
      >
        {label}
      </button>
      <p className="game-message" role="status">
        {message}
      </p>
      {presses > 0 && (
        <div className="game-actions">
          <button type="button" className="btn-secondary" onClick={reset}>
            Start over
          </button>
        </div>
      )}
    </div>
  );
}
