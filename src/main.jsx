import React from "react";
import ReactDOM from "react-dom/client";
// Importamos StrictMode para activar comprobaciones adicionales.
import { StrictMode } from "react";

// createRoot para renderizar la aplicación
import { createRoot } from "react-dom/client";

//para la autenticación
import AuthProvider from "./context/AuthProvider.jsx";

import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
 <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>
);