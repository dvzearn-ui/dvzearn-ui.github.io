import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { runAutoAds } from "./lib/ads";
import "./styles.css";

// Load the Google Publisher script once at startup (no-op in demo mode
// when VITE_GOOGLE_ADS_CLIENT is unset).
runAutoAds();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
