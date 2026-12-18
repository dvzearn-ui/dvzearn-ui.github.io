// Arcade catalog. `component` is required for playable games; `soon` marks
// the ones that only have a card for now.
import PressTheButton from "./PressTheButton";
import BubbleWrap from "./BubbleWrap";
import WakeTheCat from "./WakeTheCat";
import ClawMachine from "./ClawMachine";
import EmojiRebus from "./EmojiRebus";
import ParkingPerfection from "./ParkingPerfection";

export const GAMES = [
  {
    slug: "dont-press-the-button",
    title: "Don't Press the Button",
    emoji: "🔴",
    tagline: "It's begging you. Don't.",
    component: PressTheButton,
  },
  {
    slug: "bubble-wrap",
    title: "Bubble Wrap",
    emoji: "🫧",
    tagline: "Infinite satisfaction, zero goals.",
    component: BubbleWrap,
  },
  {
    slug: "wake-the-cat",
    title: "Wake the Cat",
    emoji: "🐱",
    tagline: "Poke the cat. Bank your points before it snaps.",
    component: WakeTheCat,
  },
  {
    slug: "claw-machine",
    title: "Claw Machine",
    emoji: "🧸",
    tagline: "It's rigged. You know it's rigged.",
    component: ClawMachine,
  },
  {
    slug: "emoji-rebus",
    title: "Emoji Rebus",
    emoji: "🧩",
    tagline: "Guess the phrase. Blame the emojis.",
    component: EmojiRebus,
  },
  {
    slug: "parking-perfection",
    title: "Parking Perfection",
    emoji: "🚗",
    tagline: "Parallel parking, but bouncy.",
    component: ParkingPerfection,
  },
];

export function getGame(slug) {
  return GAMES.find((game) => game.slug === slug);
}
