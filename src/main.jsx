import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

// Detect browser refresh
const navigationEntries =
  performance.getEntriesByType("navigation");

const isReload = navigationEntries[0]?.type === "reload";

// Redirect to Home only when refreshed
if (isReload && window.location.pathname !== "/") {
  window.history.replaceState(null, "", "/");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);