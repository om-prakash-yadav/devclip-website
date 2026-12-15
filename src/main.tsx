import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { STILL } from "./hooks";
import "./index.css";

if (STILL) document.documentElement.classList.add("still");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
