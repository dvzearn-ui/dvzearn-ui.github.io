import { useState } from "react";
import { playHiss, playMeow, playPurr, playReset } from "./sfx";

const BEST_KEY = "codehatch:cat-best";

const MESSAGES = [
  "Zzz… it's asleep. For now.",
  "One ear rotates ominously.",
  "An eye opens. It has seen things.",
  "The tail joins the conversation.",
  "A rumble starts. Not the cute kind.",
  "It's judging your life choices.",
  "It's standing up. Why is it standing up?",
  "You hear a hiss. You feel the hiss.",
  "This is between you and the cat now.",
];

// Deliberately unreliable: the cat does not share its actual patience.
const DANGER_LABELS = [
  "probably fine",
  "mostly fine",
  "fine, probably",
  "slightly not fine",
  "why",
  "run",
  "RUN",
];

function randomPatience() {
  return 5 + Math.floor(Math.random() * 6); // snaps somewhere between 5 and 10 pokes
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
    // Storage unavailable: the score just isn't remembered.
  }
}

function Eye({ cx, mood, flip }) {
  if (mood <= 1) {
    return (
      <path
        d={`M${cx - 11} 100 q11 11 22 0`}
        fill="none"
        stroke="#3b2f2f"
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  }
  if (mood === 2) {
    return (
      <path
        d={`M${cx - 11} 100 h22`}
        stroke="#3b2f2f"
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  }
  const browOuter = flip ? cx + 13 : cx - 13;
  const browInner = flip ? cx - 13 : cx + 13;
  return (
    <>
      <ellipse cx={cx} cy="99" rx="9.5" ry="11.5" fill="#fff" stroke="#3b2f2f" strokeWidth="3" />
      <circle cx={cx + (flip ? -2.5 : 2.5)} cy="100" r="4.5" fill="#3b2f2f" />
      {mood >= 4 && (
        <line
          x1={browOuter}
          y1={mood >= 5 ? 84 : 86}
          x2={browInner}
          y2={mood >= 5 ? 93 : 92}
          stroke="#3b2f2f"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}
    </>
  );
}

function CatFace({ mood, attacked }) {
  const classes = ["cat-face"];
  if (mood <= 1) classes.push("sleeping");
  if (attacked) classes.push("attacked");
  const label =
    attacked ? "Very angry cat" : mood <= 1 ? "Sleeping cat" : mood <= 3 ? "Annoyed cat" : "Angry cat";

  return (
    <svg className={classes.join(" ")} viewBox="0 0 200 190" role="img" aria-label={label}>
      <path d="M42 72 L30 20 L82 46 Z" fill="#f6a34a" stroke="#b45309" strokeWidth="4" strokeLinejoin="round" />
      <path d="M158 72 L170 20 L118 46 Z" fill="#f6a34a" stroke="#b45309" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="100" cy="105" rx="74" ry="62" fill="#f6a34a" stroke="#b45309" strokeWidth="4" />
      <path d="M84 52 q6 13 0 28" fill="none" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <path d="M100 48 q6 13 0 30" fill="none" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <path d="M116 52 q6 13 0 28" fill="none" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
      <Eye cx={72} mood={mood} />
      <Eye cx={128} mood={mood} flip />
      <path d="M100 118 l-7 -6 h14 z" fill="#f472b6" />
      {mood >= 5 ? (
        <ellipse cx="100" cy="136" rx="15" ry="11" fill="#7f1d1d" />
      ) : mood >= 3 ? (
        <path d="M88 132 h24" stroke="#3b2f2f" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <path
          d="M100 118 q-8 10 -16 2 M100 118 q8 10 16 2"
          fill="none"
          stroke="#3b2f2f"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
      <g stroke="#3b2f2f" strokeWidth="2.5" strokeLinecap="round">
        <line x1="40" y1="112" x2="70" y2="118" />
        <line x1="36" y1="126" x2="68" y2="126" />
        <line x1="160" y1="112" x2="130" y2="118" />
        <line x1="164" y1="126" x2="132" y2="126" />
      </g>
      {mood <= 1 && (
        <g fill="#64748b" fontFamily="sans-serif" fontWeight="700">
          <text x="158" y="46" fontSize="18">z</text>
          <text x="170" y="30" fontSize="14">z</text>
        </g>
      )}
    </svg>
  );
}

export default function WakeTheCat() {
  const [pokes, setPokes] = useState(0);
  const [patience, setPatience] = useState(randomPatience);
  const [attacked, setAttacked] = useState(false);
  const [best, setBest] = useState(readBest);
  const [notice, setNotice] = useState("");

  const mood = Math.min(pokes, 6);
  const message = MESSAGES[Math.min(pokes, MESSAGES.length - 1)];

  const resetRound = () => {
    setPokes(0);
    setPatience(randomPatience());
    setAttacked(false);
  };

  const poke = () => {
    if (attacked) return;
    const next = pokes + 1;
    setPokes(next);
    if (next >= patience) {
      playHiss();
      setAttacked(true);
      setNotice(`It snapped after ${next} pokes. You keep nothing.`);
    } else {
      playMeow(next);
    }
  };

  const backAway = () => {
    if (attacked || pokes === 0) return;
    if (pokes > best) {
      setBest(pokes);
      saveBest(pokes);
    }
    playPurr();
    setNotice(`You backed away with ${pokes} pokes. The cat pretends not to care.`);
    resetRound();
  };

  const tryAgain = () => {
    playReset();
    setNotice("");
    resetRound();
  };

  return (
    <div className="game-cat">
      <p className="game-score">
        Pokes: <strong>{pokes}</strong> · Best: <strong>{best}</strong>
      </p>

      <button type="button" className="cat-stage" onClick={poke} aria-label="Poke the cat">
        <CatFace mood={attacked ? 6 : mood} attacked={attacked} />
      </button>

      <div className="danger-meter" aria-hidden="true">
        <div className="danger-fill" style={{ width: `${Math.min(pokes / 8, 1) * 100}%` }} />
      </div>
      <p className="danger-label">
        Danger level: {DANGER_LABELS[Math.min(Math.floor(pokes / 1.5), DANGER_LABELS.length - 1)]}
      </p>

      <p className="game-message" role="status">
        {notice || message}
      </p>

      <div className="game-actions">
        {attacked ? (
          <button type="button" className="btn-secondary" onClick={tryAgain}>
            Try again
          </button>
        ) : (
          <button type="button" className="btn-secondary" onClick={backAway} disabled={pokes === 0}>
            {pokes === 0 ? "Poke it first" : `Back away slowly (keep ${pokes})`}
          </button>
        )}
      </div>
    </div>
  );
}
