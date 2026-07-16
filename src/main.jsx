import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LinkHub from "./LinkHub.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LinkHub />
  </StrictMode>,
);
