import { Link } from "react-router";
import { Trans } from "@lingui/react/macro";
import { PATHS } from "../path";
import LangSelector from "./LangSelector";
import Navbar from "./Navbar/Navbar";
import "./Header.css";

export default function Header() {
  const handleSkipToContent = (event) => {
    event.preventDefault();
    document.getElementById("main-content")?.focus();
  };

  return (
    <header className="app-header">
      <a
        className="app-header__skip-link"
        href="#main-content"
        onClick={handleSkipToContent}
      >
        <Trans>Aller au contenu principal</Trans>
      </a>
      <Link className="app-header__brand" to={PATHS.HOME.href}>
        <Trans>Ma TodoList</Trans>
      </Link>
      <div className="app-header__controls">
        <Navbar />
        <LangSelector />
      </div>
    </header>
  );
}
