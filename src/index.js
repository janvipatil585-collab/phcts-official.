import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App"; // This links to your App.js code

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);