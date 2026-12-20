import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router";
import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useLingui } from "@lingui/react";
import { PATHS } from "../path";
import "./Navbar.css";

function focusItem(items, index, offset) {
  const nextIndex = (index + offset + items.length) % items.length;
  items[nextIndex]?.focus();
}

export default function Navbar() {
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const triggerRef = useRef(null);
  const submenuRef = useRef(null);
  const focusSubmenuOnOpen = useRef(false);
  const { _ } = useLingui();

  useEffect(() => {
    if (isSubmenuOpen && focusSubmenuOnOpen.current) {
      submenuRef.current?.querySelector("a")?.focus();
      focusSubmenuOnOpen.current = false;
    }
  }, [isSubmenuOpen]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isSubmenuOpen) {
      event.preventDefault();
      setIsSubmenuOpen(false);
      triggerRef.current?.focus();
      return;
    }

    const items = Array.from(
      event.currentTarget.querySelectorAll("[data-top-level]"),
    );
    const index = items.indexOf(event.target);
    if (index === -1) return;

    if (event.key === "ArrowDown" && event.target === triggerRef.current) {
      event.preventDefault();
      if (isSubmenuOpen) {
        submenuRef.current?.querySelector("a")?.focus();
      } else {
        focusSubmenuOnOpen.current = true;
        setIsSubmenuOpen(true);
      }
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusItem(items, index, 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusItem(items, index, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items.at(-1)?.focus();
    }
  };

  const handleSubmenuKeyDown = (event) => {
    const supportedKeys = [
      "ArrowDown",
      "ArrowRight",
      "ArrowUp",
      "ArrowLeft",
      "Home",
      "End",
      "Escape",
    ];
    if (!supportedKeys.includes(event.key)) return;

    event.stopPropagation();
    event.preventDefault();

    if (event.key === "Escape") {
      setIsSubmenuOpen(false);
      triggerRef.current?.focus();
      return;
    }

    const items = Array.from(event.currentTarget.querySelectorAll("a[href]"));
    const index = items.indexOf(event.target);
    if (index === -1) return;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      focusItem(items, index, 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      focusItem(items, index, -1);
    } else if (event.key === "Home") {
      items[0]?.focus();
    } else if (event.key === "End") {
      items.at(-1)?.focus();
    }
  };

  const closeSubmenu = () => setIsSubmenuOpen(false);

  return (
    <nav
      className="site-nav"
      aria-label={_(msg`Navigation principale`)}
      onKeyDown={handleKeyDown}
    >
      <ul className="site-nav__list">
        <li className="site-nav__item">
          <NavLink
            className="site-nav__link"
            data-top-level
            end
            to={PATHS.HOME.href}
            onClick={closeSubmenu}
          >
            <Trans>Accueil</Trans>
          </NavLink>
        </li>
        <li className="site-nav__item">
          <button
            ref={triggerRef}
            className="site-nav__trigger"
            type="button"
            data-top-level
            aria-expanded={isSubmenuOpen}
            aria-controls="task-navigation"
            onClick={() => setIsSubmenuOpen((open) => !open)}
          >
            <Trans>Tâches</Trans>
          </button>
          <ul
            ref={submenuRef}
            id="task-navigation"
            className="site-nav__submenu"
            hidden={!isSubmenuOpen}
            onKeyDown={handleSubmenuKeyDown}
          >
            <li className="site-nav__item">
              <NavLink
                className="site-nav__link"
                to={PATHS.TODOS.href}
                onClick={closeSubmenu}
              >
                <Trans>Liste des tâches</Trans>
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink
                className="site-nav__link"
                to={PATHS.ARCHIVES.href}
                onClick={closeSubmenu}
              >
                <Trans>Archives</Trans>
              </NavLink>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  );
}
