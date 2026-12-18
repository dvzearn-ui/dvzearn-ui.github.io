import { useEffect, useRef, useState } from "react";
import {
  playClawGrab,
  playClawWhir,
  playCoin,
  playReset,
  playSlipWhistle,
} from "./sfx";

const BEST_KEY = "codehatch:claw-best";
const PLUSHIES = ["🧸", "🐻", "🦄", "🐸", "🦖", "🐙", "🦊", "🐼", "🐷", "👾"];
const GRAB_RANGE = 10; // percent
const GRIP_CHANCE = 0.45;
const COINS_PER_INSERT = 3;
const RAGE_LIMIT = 5;

let prizeId = 0;

function randomPile() {
  return Array.from({ length: 8 }, () => {
    prizeId += 1;
    return {
      id: prizeId,
      emoji: PLUSHIES[Math.floor(Math.random() * PLUSHIES.length)],
      x: 12 + Math.random() * 78,
      tilt: Math.round((Math.random() - 0.5) * 30),
    };
  });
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

function ClawIcon() {
  return (
    <svg className="claw-icon" viewBox="0 0 40 52" aria-hidden="true">
      <line x1="20" y1="0" x2="20" y2="18" stroke="#94a3b8" strokeWidth="4" />
      <path
        d="M20 18 L7 44 M20 18 L33 44"
        stroke="#94a3b8"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M7 44 q-2 6 4 6 M33 44 q2 6 -4 6" stroke="#94a3b8" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function ClawMachine() {
  const [clawX, setClawX] = useState(50);
  const [phase, setPhase] = useState("idle"); // idle | dropping | lifting
  const [prizes, setPrizes] = useState(randomPile);
  const [held, setHeld] = useState(null);
  const [collection, setCollection] = useState([]);
  const [coins, setCoins] = useState(5);
  const [rage, setRage] = useState(0);
  const [message, setMessage] = useState("Move the claw. Waste your coins.");
  const [best, setBest] = useState(readBest);

  const timers = useRef([]);
  const later = (fn, ms) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const busy = phase !== "idle";

  const move = (direction) => {
    if (busy) return;
    setClawX((x) => Math.min(94, Math.max(6, x + direction * 6)));
  };

  const drop = () => {
    if (busy) return;
    if (coins <= 0) {
      setMessage("No coins left. The machine is not amused.");
      return;
    }

    let pile = prizes;
    if (pile.length === 0) {
      pile = randomPile();
      setPrizes(pile);
      setMessage("The machine restocks, begrudgingly.");
    }

    setCoins((count) => count - 1);
    setPhase("dropping");
    setMessage("Down we go…");
    playClawWhir();

    later(() => {
      const nearest = pile.reduce(
        (closest, prize) =>
          Math.abs(prize.x - clawX) < Math.abs(closest.x - clawX) ? prize : closest,
        pile[0]
      );
      const inRange = nearest && Math.abs(nearest.x - clawX) <= GRAB_RANGE;

      let grabbed = null;
      if (inRange && Math.random() < GRIP_CHANCE) {
        grabbed = nearest;
        setHeld(grabbed);
        setPrizes((list) => list.filter((prize) => prize.id !== grabbed.id));
        playClawGrab();
        setMessage("Got it! Don't breathe.");
      } else {
        playSlipWhistle();
        setMessage(inRange ? "It slipped. It always slips." : "You grabbed air. Impressive.");
        const nextRage = rage + 1;
        if (nextRage >= RAGE_LIMIT) {
          setRage(0);
          setCoins((count) => count + 1);
          setMessage("The machine feels guilty. It gives you a free coin.");
        } else {
          setRage(nextRage);
        }
      }

      setPhase("lifting");

      later(() => {
        if (grabbed) {
          const wonCount = collection.length + 1;
          setHeld(null);
          setCollection((list) => [...list, grabbed]);
          if (wonCount > best) {
            setBest(wonCount);
            saveBest(wonCount);
          }
          playReset();
          setMessage("You won a plushie! The machine is as shocked as you are.");
          setRage(0);
        }
        setPhase("idle");
      }, 750);
    }, 800);
  };

  const insertCoin = () => {
    setCoins((count) => count + COINS_PER_INSERT);
    playCoin();
    setMessage("Imaginary coins accepted. No refunds.");
  };

  return (
    <div className="game-claw">
      <p className="game-score">
        🪙 <strong>{coins}</strong> · Won: <strong>{collection.length}</strong> · Best:{" "}
        <strong>{best}</strong>
      </p>

      <div className="claw-machine">
        <div className="claw-glass">
          <div className="claw-rail" />
          <div
            className={phase === "dropping" ? "claw lowered" : "claw"}
            style={{ left: `${clawX}%` }}
          >
            <ClawIcon />
            {held && <span className="claw-held">{held.emoji}</span>}
          </div>

          <div className="prize-pile">
            {prizes.map((prize) => (
              <span
                key={prize.id}
                className="plush"
                style={{ left: `${prize.x}%`, transform: `rotate(${prize.tilt}deg)` }}
                aria-hidden="true"
              >
                {prize.emoji}
              </span>
            ))}
          </div>

          <div className="claw-chute">PRIZE</div>
        </div>

        <div className="claw-controls">
          <button type="button" className="btn-secondary" onClick={() => move(-1)} disabled={busy} aria-label="Move claw left">
            ◀
          </button>
          <button type="button" className="btn-primary" onClick={drop} disabled={busy}>
            {phase === "dropping" ? "…" : "DROP"}
          </button>
          <button type="button" className="btn-secondary" onClick={() => move(1)} disabled={busy} aria-label="Move claw right">
            ▶
          </button>
        </div>
      </div>

      <div className="rage-meter" aria-hidden="true">
        <div className="rage-fill" style={{ width: `${(rage / RAGE_LIMIT) * 100}%` }} />
      </div>
      <p className="danger-label">Machine guilt: {rage}/{RAGE_LIMIT}</p>

      <p className="game-message" role="status">
        {message}
      </p>

      <div className="game-actions">
        {coins === 0 ? (
          <button type="button" className="btn-secondary" onClick={insertCoin}>
            Insert imaginary coin
          </button>
        ) : (
          <span className="muted">Each drop costs one coin.</span>
        )}
      </div>

      <div className="claw-shelf" aria-label="Plushies won">
        {collection.length === 0 ? (
          <span className="muted">Your shelf is empty. For now.</span>
        ) : (
          collection.map((prize, index) => (
            <span key={`${prize.id}-${index}`} className="shelf-plush" aria-hidden="true">
              {prize.emoji}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
