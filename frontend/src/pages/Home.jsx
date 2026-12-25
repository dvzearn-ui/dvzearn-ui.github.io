import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Sidebar from "../components/Sidebar";
import SidebarLeft from "../components/SidebarLeft";
import { AdUnit, ADSLAB_UNITS } from "../lib/ads";
import { GAMES } from "../games";

function GameCard({ game }) {
  const body = (
    <>
      <span className="game-emoji" aria-hidden="true">
        {game.emoji}
      </span>
      <span className="game-card-body">
        <strong>{game.title}</strong>
        <span className="muted">{game.tagline}</span>
      </span>
      <span className={game.soon ? "game-pill soon" : "game-pill"}>
        {game.soon ? "Soon" : "Play"}
      </span>
    </>
  );

  if (game.soon) {
    return (
      <div className="game-card soon" aria-disabled="true">
        {body}
      </div>
    );
  }

  return (
    <Link className="game-card" to={`/games/${game.slug}`}>
      {body}
    </Link>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = "CodeHatch Arcade — silly little games";
  }, []);

  const playable = GAMES.filter((game) => !game.soon);
  const comingSoon = GAMES.filter((game) => game.soon);

  return (
    <Layout>
      <main className="home arcade">
        {/* Hero lives in the centre column, framed by the ad rails, so the
            column ads are visible immediately on load. */}
        <div className="container">
          <SidebarLeft />
          <div className="content">
            <section className="hero arcade-hero">
              <p className="hero-kicker">🎮 The CodeHatch Arcade</p>
              <h1>Dumb little games. Serious time-wasting.</h1>
              <p>
                No downloads, no accounts, no skills required. Just press things
                and see what happens.
              </p>
              <div className="cta">
                <a className="btn" href="#games">
                  Pick a game
                </a>
                <Link className="btn btn-outline" to="/blog">
                  Read something instead
                </Link>
              </div>
            </section>

            <AdUnit unit={ADSLAB_UNITS.topBanner} className="banner-ad banner-ad-top" />

            <section id="games" className="game-section">
              <h2>Play now</h2>
              <div className="game-grid">
                {playable.map((game) => (
                  <GameCard key={game.slug} game={game} />
                ))}
              </div>

              {comingSoon.length > 0 && (
                <>
                  <h2>Coming soon (allegedly)</h2>
                  <div className="game-grid">
                    {comingSoon.map((game) => (
                      <GameCard key={game.slug} game={game} />
                    ))}
                  </div>
                </>
              )}
            </section>

            <AdUnit unit={ADSLAB_UNITS.bottomBanner} className="banner-ad" />
          </div>

          <Sidebar>
            <h3 className="sidebar-title">House rules</h3>
            <ul className="sidebar-list">
              <li>There are no rules.</li>
              <li>You can't win.</li>
              <li>That's the point.</li>
            </ul>
          </Sidebar>
        </div>
      </main>
    </Layout>
  );
}
