// Right rail for supplementary links. No advertising here: ads are placed
// inside content flow (in-feed / in-article), never in a rail that is hidden
// on small screens or adjacent to navigation.
export default function Sidebar({ children }) {
  return <aside className="sidebar">{children}</aside>;
}
