import React from "react";
import { createRoot } from "react-dom/client";
// Cascade contract: legacy base (style.css) first, then engine styles (imported by their
// components), then the Curioport shell (curioport.css, imported last by App).
import "./style.css";
import App from "./App";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
