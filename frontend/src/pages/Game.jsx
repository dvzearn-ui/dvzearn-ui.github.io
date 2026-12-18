import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import { AdUnit, ADSLAB_UNITS } from "../lib/ads";
import { getGame } from "../games";
import { isSfxMuted, setSfxMuted } from "../games/sfx";

export default function Game() {
  const { slug } = useParams();
  const game = getGame(slug);
  const [muted, setMuted] = useState(isSfxMuted);

  useEffect(() => {
    document.title = game
      ? `${game.title} — CodeHatch Arcade`
      : "Game not found — CodeHatch Arcade";
  }, [game]);

  // Not-yet-built game: a real page, but no ads on an under-construction screen.
  if (game && !game.component) {
    return (
      <Layout showAd={false}>
        <main className="game-page">
          <div className="container">
            <div className="content">
              <h1>
                <span aria-hidden="true">{game.emoji}</span> {game.title}
              </h1>
              <p>
                This one is still being built. Check back later, or head to the{" "}
                <Link to="/">arcade</Link> for the games that already work.
              </p>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  // Unknown game: no ads on this no-content screen.
  if (!game) {
    return (
      <Layout showAd={false}>
        <main className="game-page">
          <div className="container">
            <div className="content">
              <h1>Game not found</h1>
              <p>
                That game doesn't exist. Head back to the{" "}
                <Link to="/">arcade</Link> and pick something else.
              </p>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const GameComponent = game.component;

  return (
    <Layout>
      <main className="game-page">
        <div className="container">
          <SidebarLeft />
          <div className="content">
            {/* Ads sit outside the game shell, never next to its controls. */}
            <AdUnit unit={ADSLAB_UNITS.topBanner} className="banner-ad banner-ad-top" />
            <div className="game-shell">
              <header className="game-head">
                <Link className="back-link" to="/">
                  ← All games
                </Link>
                <h1>
                  <span aria-hidden="true">{game.emoji}</span> {game.title}
                </h1>
                <p className="muted">{game.tagline}</p>
                <button
                  type="button"
                  className="sfx-toggle"
                  aria-pressed={!muted}
                  onClick={() => {
                    const next = !muted;
                    setSfxMuted(next);
                    setMuted(next);
                  }}
                >
                  {muted ? "🔇 Sound off" : "🔊 Sound on"}
                </button>
              </header>
              <GameComponent />
            </div>
            <AdUnit unit={ADSLAB_UNITS.bottomBanner} className="banner-ad" />
          </div>
          <Sidebar>
            <h3 className="sidebar-title">More games</h3>
            <ul className="sidebar-list">
              <li>
                <Link to="/">Back to the arcade</Link>
              </li>
              <li>
                <Link to="/blog">Read the blog instead</Link>
              </li>
            </ul>
          </Sidebar>
        </div>
      </main>
    </Layout>
  );
}
