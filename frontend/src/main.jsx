import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import "@fontsource-variable/anek-latin/wdth.css";
import "./index.css";
import App from "./app/App";

// "npm run build -- --mode preview" makes a copy that works inside a hosted page without its own URLs.
// eslint-disable-next-line react-refresh/only-export-components
const Router = import.meta.env.MODE === "preview" ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
