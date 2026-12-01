import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// The Google AdSense script is loaded lazily, exactly once, only when an ad
// unit actually renders on a content page (see lib/ads.jsx). Nothing is loaded
// on pages without publisher content, and nothing loads when no publisher ID
// is configured.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
