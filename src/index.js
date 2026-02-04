// index.js or main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      {" "}
      {/* Router must wrap the App to provide context to Routes */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
