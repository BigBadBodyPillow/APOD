import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

//components
import { RainbowLine } from "./components/RainbowLine.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RainbowLine />
    <App />
  </StrictMode>,
);
