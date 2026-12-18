import { useEffect, useRef, useState } from "react";
import { playBump, playReset } from "./sfx";

const W = 640;
const H = 420;
const CAR_W = 46;
const CAR_H = 24;
const CAR_RADIUS = 16;

const LEVELS = [
  {
    spot: { x: 380, y: 40, w: 120, h: 46 },
    parked: [
      { x: 60, y: 40, w: 70, h: 46, color: "#64748b" },
      { x: 150, y: 40, w: 70, h: 46, color: "#94a3b8" },
      { x: 240, y: 40, w: 70, h: 46, color: "#475569" },
      { x: 310, y: 40, w: 70, h: 46, color: "#94a3b8" },
      { x: 500, y: 40, w: 70, h: 46, color: "#64748b" },
      { x: 180, y: 330, w: 70, h: 46, color: "#475569" },
      { x: 280, y: 330, w: 70, h: 46, color: "#94a3b8" },
      { x: 380, y: 330, w: 70, h: 46, color: "#64748b" },
    ],
    cones: [],
    hint: "Between the two cars at the top. Gently.",
  },
  {
    spot: { x: 392, y: 40, w: 96, h: 46 },
    parked: [
      { x: 60, y: 40, w: 70, h: 46, color: "#64748b" },
      { x: 150, y: 40, w: 70, h: 46, color: "#94a3b8" },
      { x: 240, y: 40, w: 70, h: 46, color: "#475569" },
      { x: 310, y: 40, w: 82, h: 46, color: "#94a3b8" },
      { x: 488, y: 40, w: 82, h: 46, color: "#64748b" },
      { x: 180, y: 330, w: 70, h: 46, color: "#475569" },
      { x: 280, y: 330, w: 70, h: 46, color: "#94a3b8" },
      { x: 380, y: 330, w: 70, h: 46, color: "#64748b" },
    ],
    cones: [{ x: 330, y: 210 }],
    hint: "Same spot, less room, one cone. Good luck.",
  },
  {
    spot: { x: 402, y: 40, w: 80, h: 46 },
    parked: [
      { x: 60, y: 40, w: 70, h: 46, color: "#64748b" },
      { x: 150, y: 40, w: 70, h: 46, color: "#94a3b8" },
      { x: 240, y: 40, w: 70, h: 46, color: "#475569" },
      { x: 310, y: 40, w: 92, h: 46, color: "#94a3b8" },
      { x: 482, y: 40, w: 88, h: 46, color: "#64748b" },
      { x: 180, y: 330, w: 70, h: 46, color: "#475569" },
      { x: 280, y: 330, w: 70, h: 46, color: "#94a3b8" },
      { x: 380, y: 330, w: 70, h: 46, color: "#64748b" },
    ],
    cones: [
      { x: 300, y: 200 },
      { x: 360, y: 240 },
    ],
    hint: "The spot shrank and the cones are laughing at you.",
  },
];

const BUMP_QUIPS = [
  "That's coming out of your deposit.",
  "The other car felt that.",
  "Dent number one. Character.",
  "You're not parking, you're negotiating.",
  "The insurance company has questions.",
  "At this point, it's abstract art.",
];

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCar(ctx, x, y, angle, color, isPlayer = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.fillStyle = "rgba(0,0,0,0.25)";
  roundRect(ctx, -CAR_W / 2 + 2, -CAR_H / 2 + 3, CAR_W, CAR_H, 7);
  ctx.fill();

  ctx.fillStyle = color;
  roundRect(ctx, -CAR_W / 2, -CAR_H / 2, CAR_W, CAR_H, 7);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.38)";
  roundRect(ctx, -8, -CAR_H / 2 + 4, 15, CAR_H - 8, 3);
  ctx.fill();

  ctx.fillStyle = "#111827";
  for (const [wx, wy] of [
    [-15, -CAR_H / 2 - 1],
    [14, -CAR_H / 2 - 1],
    [-15, CAR_H / 2 - 3],
    [14, CAR_H / 2 - 3],
  ]) {
    ctx.fillRect(wx, wy, 9, 4);
  }

  if (isPlayer) {
    ctx.fillStyle = "#fde047";
    ctx.fillRect(CAR_W / 2 - 4, -CAR_H / 2 + 4, 3, 5);
    ctx.fillRect(CAR_W / 2 - 4, CAR_H / 2 - 9, 3, 5);
  }
  ctx.restore();
}

function drawCone(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(10, 10);
  ctx.lineTo(-10, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillRect(-6, -1, 12, 5);
  ctx.fillStyle = "#ea580c";
  ctx.fillRect(-12, 9, 24, 4);
  ctx.restore();
}

function circleHitsRect(cx, cy, r, rect) {
  const nearestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const nearestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  const dx = cx - nearestX;
  const dy = cy - nearestY;
  return dx * dx + dy * dy < r * r;
}

function normalizeAngle(angle) {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export default function ParkingPerfection() {
  const canvasRef = useRef(null);
  const keysRef = useRef({ up: false, down: false, left: false, right: false });
  const [level, setLevel] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [dents, setDents] = useState(0);
  const [parked, setParked] = useState(false);
  const [status, setStatus] = useState("Arrow keys / WASD to drive. Park in the green spot.");

  const def = LEVELS[level % LEVELS.length];

  // Keyboard controls.
  useEffect(() => {
    const keys = keysRef.current;
    const map = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
      w: "up",
      s: "down",
      a: "left",
      d: "right",
    };
    const handler = (pressed) => (event) => {
      const key = map[event.key] || map[event.key.toLowerCase()];
      if (!key) return;
      keys[key] = pressed;
      event.preventDefault();
    };
    const onDown = handler(true);
    const onUp = handler(false);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      keysRef.current = { up: false, down: false, left: false, right: false };
    };
  }, []);

  // Game loop.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const keys = keysRef.current;
    const obstacles = [...def.parked, ...def.cones.map((cone) => ({ x: cone.x - 12, y: cone.y - 14, w: 24, h: 26 }))];
    const spot = def.spot;

    const car = { x: 80, y: 210, angle: 0, speed: 0 };
    let dentCount = 0;
    let lastBump = 0;
    let won = false;
    let raf = 0;
    let last = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!won) {
        const throttle = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
        const steer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

        car.speed += throttle * (throttle > 0 ? 170 : 120) * dt;
        car.speed *= Math.pow(0.35, dt);
        car.speed = Math.max(-90, Math.min(160, car.speed));
        if (throttle === 0 && Math.abs(car.speed) < 3) car.speed = 0;

        car.angle += steer * car.speed * 0.02 * dt;

        const prevX = car.x;
        const prevY = car.y;
        car.x += Math.cos(car.angle) * car.speed * dt;
        car.y += Math.sin(car.angle) * car.speed * dt;

        let bumped = false;
        if (car.x < 16 + CAR_RADIUS || car.x > W - 16 - CAR_RADIUS) {
          car.x = Math.max(16 + CAR_RADIUS, Math.min(W - 16 - CAR_RADIUS, car.x));
          bumped = true;
        }
        if (car.y < 16 + CAR_RADIUS || car.y > H - 16 - CAR_RADIUS) {
          car.y = Math.max(16 + CAR_RADIUS, Math.min(H - 16 - CAR_RADIUS, car.y));
          bumped = true;
        }
        for (const rect of obstacles) {
          if (circleHitsRect(car.x, car.y, CAR_RADIUS, rect)) {
            bumped = true;
            break;
          }
        }
        if (bumped) {
          car.x = prevX;
          car.y = prevY;
          car.speed *= -0.4;
          if (now - lastBump > 450) {
            lastBump = now;
            dentCount += 1;
            setDents(dentCount);
            setStatus(BUMP_QUIPS[Math.min(dentCount - 1, BUMP_QUIPS.length - 1)]);
            playBump();
          }
        }

        const inside =
          car.x > spot.x + 10 &&
          car.x < spot.x + spot.w - 10 &&
          car.y > spot.y + 10 &&
          car.y < spot.y + spot.h - 10;
        if (inside && Math.abs(normalizeAngle(car.angle)) < 0.32 && Math.abs(car.speed) < 10) {
          won = true;
          car.speed = 0;
          setParked(true);
          setStatus(dentCount === 0 ? "PARKED. Flawless. Show-off." : "PARKED. Barely. Take the win.");
          playReset();
        }
      }

      // ---------- draw ----------
      ctx.fillStyle = "#3f3f46";
      ctx.fillRect(0, 0, W, H);

      // asphalt speckles
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      for (let i = 0; i < 60; i += 1) {
        ctx.fillRect((i * 97) % W, (i * 53) % H, 2, 2);
      }

      // lot border
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.strokeRect(16, 16, W - 32, H - 32);
      ctx.setLineDash([]);

      // lane arrow
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath();
      ctx.moveTo(300, 210);
      ctx.lineTo(330, 195);
      ctx.lineTo(330, 225);
      ctx.closePath();
      ctx.fill();

      // the spot
      ctx.fillStyle = "rgba(34,197,94,0.18)";
      ctx.fillRect(spot.x, spot.y, spot.w, spot.h);
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(134,239,172,0.9)";
      ctx.font = "bold 22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("P", spot.x + spot.w / 2, spot.y + spot.h / 2 + 8);

      // obstacles
      for (const rect of def.parked) {
        drawCar(ctx, rect.x + rect.w / 2, rect.y + rect.h / 2, 0, rect.color);
      }
      for (const cone of def.cones) drawCone(ctx, cone.x, cone.y);

      // player
      drawCar(ctx, car.x, car.y, car.angle, "#ef4444", true);

      // win overlay
      if (won) {
        ctx.fillStyle = "rgba(0,0,0,0.55)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#4ade80";
        ctx.font = "bold 46px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("PARKED!", W / 2, H / 2 - 10);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "18px sans-serif";
        ctx.fillText(dentCount === 0 ? "Zero dents. Incredible." : `With ${dentCount} dent${dentCount === 1 ? "" : "s"}. Still counts.`, W / 2, H / 2 + 26);
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [level, attempt, def]);

  const press = (key, pressed) => {
    keysRef.current[key] = pressed;
  };

  const nextLevel = () => {
    setLevel((value) => value + 1);
    setAttempt(0);
    setDents(0);
    setParked(false);
    setStatus("Arrow keys / WASD to drive. Park in the green spot.");
  };

  const retry = () => {
    setAttempt((value) => value + 1);
    setDents(0);
    setParked(false);
    setStatus("Arrow keys / WASD to drive. Park in the green spot.");
  };

  return (
    <div className="game-parking">
      <p className="game-score">
        Level <strong>{(level % LEVELS.length) + 1}</strong> · Dents: <strong>{dents}</strong>
      </p>
      <p className="muted parking-hint">{def.hint}</p>

      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="parking-canvas"
        aria-label="Parking lot game. Drive the red car into the green parking spot."
      />

      <div className="drive-pad" aria-label="Driving controls">
        <button type="button" onPointerDown={() => press("up", true)} onPointerUp={() => press("up", false)} onPointerLeave={() => press("up", false)} onPointerCancel={() => press("up", false)} aria-label="Accelerate">
          ▲
        </button>
        <button type="button" onPointerDown={() => press("left", true)} onPointerUp={() => press("left", false)} onPointerLeave={() => press("left", false)} onPointerCancel={() => press("left", false)} aria-label="Steer left">
          ◀
        </button>
        <button type="button" onPointerDown={() => press("down", true)} onPointerUp={() => press("down", false)} onPointerLeave={() => press("down", false)} onPointerCancel={() => press("down", false)} aria-label="Reverse">
          ▼
        </button>
        <button type="button" onPointerDown={() => press("right", true)} onPointerUp={() => press("right", false)} onPointerLeave={() => press("right", false)} onPointerCancel={() => press("right", false)} aria-label="Steer right">
          ▶
        </button>
      </div>

      <p className="game-message" role="status">
        {status}
      </p>

      <div className="game-actions">
        {parked ? (
          <button type="button" className="btn-primary" onClick={nextLevel}>
            Next level
          </button>
        ) : (
          <button type="button" className="btn-secondary" onClick={retry}>
            Reset car
          </button>
        )}
      </div>
    </div>
  );
}
