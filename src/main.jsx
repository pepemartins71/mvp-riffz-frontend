import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { TreinoProvider } from "./contextos/TreinoContexto.jsx";
import "./estilos/global.css";

createRoot(document.getElementById("raiz")).render(
  <StrictMode>
    <BrowserRouter>
      <TreinoProvider>
        <App />
      </TreinoProvider>
    </BrowserRouter>
  </StrictMode>
);
