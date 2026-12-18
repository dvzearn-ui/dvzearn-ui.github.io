import { useState } from "react";
import { playCorrect, playWrong } from "./sfx";

const BEST_KEY = "codehatch:rebus-best";
const ROUND_SIZE = 8;

const PUZZLES = [
  { emojis: "🧊🧊👶", answer: "Ice Ice Baby", hint: "Song · 3 words" },
  { emojis: "☔🐱🐶", answer: "Raining cats and dogs", hint: "Idiom · 4 words" },
  { emojis: "📚🐛", answer: "Bookworm", hint: "One word" },
  { emojis: "🍳🛏️", answer: "Breakfast in bed", hint: "Phrase · 3 words" },
  { emojis: "🐝🦵", answer: "Bee's knees", hint: "Idiom · 2 words" },
  { emojis: "🍯🌙", answer: "Honeymoon", hint: "One word" },
  { emojis: "🔥🐶", answer: "Hot dog", hint: "Food · 2 words" },
  { emojis: "🐱🐟", answer: "Catfish", hint: "Animal · one word" },
  { emojis: "🥜🧈", answer: "Peanut butter", hint: "Food · 2 words" },
  { emojis: "🐷💰", answer: "Piggy bank", hint: "Thing · 2 words" },
  { emojis: "🎵👂", answer: "Music to my ears", hint: "Idiom · 4 words" },
  { emojis: "🌊🐴", answer: "Seahorse", hint: "Animal · one word" },
  { emojis: "⭐🐟", answer: "Starfish", hint: "Animal · one word" },
  { emojis: "🌙🚶", answer: "Moonwalk", hint: "Dance · one word" },
  { emojis: "🤴🦁", answer: "Lion King", hint: "Movie · 2 words" },
  { emojis: "🕷️👨", answer: "Spider-Man", hint: "Superhero · 2 words" },
  { emojis: "👁️🍬", answer: "Eye candy", hint: "Idiom · 2 words" },
  { emojis: "🌞🕶️", answer: "Sunglasses", hint: "Thing · one word" },
];

const ALIASES = {
  "bee's knees": ["bees knees"],
  "lion king": ["the lion king"],
  "spider-man": ["spiderman", "spider man"],
  "raining cats and dogs": ["it's raining cats and dogs", "rain cats and dogs"],
};

const WRONG_MESSAGES = [
  "Nope. Try thinking in emoji.",
  "Wrong, but creative.",
  "The emojis are disappointed.",
  "That's not it. The emojis refuse to comment.",
  "Close-ish. In a different universe.",
];

const RIGHT_MESSAGES = [
  "Yes! The emojis approve.",
  "Correct! Sadly, you now know how my brain works.",
  "Nailed it. The emojis will remember this.",
  "Right! You may proceed to the next nonsense.",
];

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^the /, "");
}

function isCorrect(puzzle, guess) {
  const normalized = normalize(guess);
  if (!normalized) return false;
  const answers = [normalize(puzzle.answer), ...(ALIASES[normalize(puzzle.answer)] || []).map(normalize)];
  return answers.includes(normalized);
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeRound() {
  return shuffle(PUZZLES).slice(0, ROUND_SIZE);
}

function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage unavailable: best score just isn't remembered.
  }
}

export default function EmojiRebus() {
  const [round, setRound] = useState(makeRound);
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [status, setStatus] = useState("idle"); // idle | correct | wrong | revealed
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [solved, setSolved] = useState(0);
  const [best, setBest] = useState(readBest);
  const [feedback, setFeedback] = useState("");

  const finished = index >= round.length;
  const puzzle = finished ? null : round[index];

  const submit = (event) => {
    event.preventDefault();
    if (!puzzle || status === "correct" || status === "revealed") return;

    if (isCorrect(puzzle, guess)) {
      playCorrect();
      setStatus("correct");
      setSolved((count) => count + 1);
      setFeedback(RIGHT_MESSAGES[Math.floor(Math.random() * RIGHT_MESSAGES.length)]);
    } else {
      playWrong();
      setAttempts((count) => count + 1);
      setStatus("wrong");
      setFeedback(WRONG_MESSAGES[Math.floor(Math.random() * WRONG_MESSAGES.length)]);
    }
  };

  const next = () => {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setGuess("");
    setStatus("idle");
    setAttempts(0);
    setShowHint(false);
    setFeedback("");
    if (nextIndex >= round.length) {
      const score = solved;
      if (score > best) {
        setBest(score);
        saveBest(score);
      }
    }
  };

  const reveal = () => {
    if (!puzzle) return;
    setStatus("revealed");
    setFeedback(`It was “${puzzle.answer}”. The emojis forgive you.`);
  };

  const restart = () => {
    setRound(makeRound());
    setIndex(0);
    setGuess("");
    setStatus("idle");
    setAttempts(0);
    setShowHint(false);
    setSolved(0);
    setFeedback("");
  };

  if (finished) {
    return (
      <div className="game-rebus">
        <p className="game-score">
          Round over · Best: <strong>{best}</strong>
        </p>
        <p className="rebus-final">
          You solved <strong>{solved}</strong> of {round.length}.{" "}
          {solved === round.length
            ? "The emojis bow to you. 🫡"
            : solved === 0
              ? "The emojis are concerned. 🤨"
              : "Respectable nonsense. 🎉"}
        </p>
        <div className="game-actions">
          <button type="button" className="btn-primary" onClick={restart}>
            Play again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-rebus">
      <p className="game-score">
        Puzzle <strong>{index + 1}</strong> / {round.length} · Solved:{" "}
        <strong>{solved}</strong> · Best: <strong>{best}</strong>
      </p>

      <div className="rebus-card" aria-label="Emoji puzzle">
        <span className="rebus-emojis">{puzzle.emojis}</span>
      </div>

      <form className="rebus-form" onSubmit={submit}>
        <input
          id="rebus-guess"
          type="text"
          aria-label="Your guess"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          placeholder="What's the phrase?"
          autoComplete="off"
          spellCheck="false"
          disabled={status === "correct" || status === "revealed"}
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={status === "correct" || status === "revealed"}
        >
          Check
        </button>
      </form>

      <p className="game-message" role="status">
        {feedback || "Guess the phrase from the emojis."}
      </p>

      {showHint ? (
        <p className="rebus-hint">Hint: {puzzle.hint}</p>
      ) : (
        <button
          type="button"
          className="rebus-hint-btn"
          onClick={() => setShowHint(true)}
          disabled={status === "correct" || status === "revealed"}
        >
          Need a hint?
        </button>
      )}

      {(status === "correct" || status === "revealed" || attempts >= 3) && (
        <div className="game-actions">
          {status !== "correct" && status !== "revealed" && (
            <button type="button" className="btn-secondary" onClick={reveal}>
              Reveal answer
            </button>
          )}
          <button type="button" className="btn-primary" onClick={next}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}
