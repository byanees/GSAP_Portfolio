import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// One stylesheet, bundled from src/ (not public/) so the build can purge and
// minify it. It starts with the font faces.
import "@/styles/site/index.css";

import App from "@/App";

const container = document.getElementById("root")!;

const tree = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Below-the-fold sections render normally from here on (see .cv-defer in
// index.html), so the scroll effects measure the real page.
document.documentElement.classList.remove("cv-defer");

// The build prerenders every route, so in production the container already
// holds the markup and React only needs to attach to it. The empty-container
// path keeps `vite dev` working, where nothing is prerendered. (In a
// prerendered page this module is only requested after the first paint; see
// scripts/prerender.mjs.)
if (container.firstChild) hydrateRoot(container, tree);
else createRoot(container).render(tree);
