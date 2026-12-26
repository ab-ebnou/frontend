import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { i18n, I18nProvider, activate } from "./i18n";
import { HashRouter } from "react-router";
import { TodoProvider } from "./contexts/TodoProvider";

activate("fr");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <I18nProvider i18n={i18n}>
        <TodoProvider>
          <App />
        </TodoProvider>
      </I18nProvider>
    </HashRouter>
  </StrictMode>,
);