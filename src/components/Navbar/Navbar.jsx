import React, { useState, useRef, useEffect } from "react";
import { ArchiveX, ChevronDown, ListCheck, Home } from "lucide-react";
import { msg } from "@lingui/core/macro";
import "./Navbar.css";
import { useLingui } from "@lingui/react";
import { NavLink } from "react-router";
import { PATHS } from "../../path";

function RegularMenuItem({ item, handleKeyDown }) {
  return (
    <NavLink
      data-item-id={item.id}
      to={item.href}
      className="navbar-link"
      role="menuitem"
      onKeyDown={(e) => handleKeyDown(e, item.id, false)}
    >
      <item.icon className="navbar-icon" />
      {item.label}
    </NavLink>
  );
}

function DropdownMenuItem({
  handleSubmenuKeyDown,
  handleKeyDown,
  activeDropdown,
  setActiveDropdown,
  item,
}) {
  return (
    <>
      <button
        id={`menu-button-${item.id}`}
        data-item-id={item.id}
        className="navbar-button"
        role="menuitem"
        aria-haspopup="true"
        aria-expanded={activeDropdown === item.id}
        onKeyDown={(e) => handleKeyDown(e, item.id, true)}
        onClick={() =>
          setActiveDropdown(activeDropdown === item.id ? null : item.id)
        }
        onMouseEnter={() => setActiveDropdown(item.id)}
      >
        <item.icon className="navbar-icon" />
        {item.label}
        <ChevronDown
          className={`navbar-chevron ${activeDropdown === item.id ? "navbar-chevron--rotated" : ""}`}
        />
      </button>

      {activeDropdown === item.id && (
        <DropDownMenu
          handleSubmenuKeyDown={handleSubmenuKeyDown}
          setActiveDropdown={setActiveDropdown}
          item={item}
        />
      )}
    </>
  );
}

function DropDownMenu({ handleSubmenuKeyDown, setActiveDropdown, item }) {
  return (
    <div
      data-submenu={item.id}
      className="navbar-dropdown"
      role="menu"
      aria-orientation="vertical"
      aria-labelledby={`menu-button-${item.id}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="navbar-dropdown-content">
        {item.children.map((child, index) => (
          <NavLink
            key={child.id}
            data-submenu-index={index}
            to={child.href}
            className="navbar-dropdown-item"
            role="menuitem"
            onKeyDown={(e) =>
              handleSubmenuKeyDown(e, item.id, item.children, index)
            }
          >
            {child.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const menubarRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const { _ } = useLingui();

  // Configuration des éléments de navigation

  const navItems = [
    {
      ...PATHS.HOME,
      icon: Home,
      label: _(msg`Accueil`),
    },
    {
      ...PATHS.TODOS,
      icon: ListCheck,
      label: _(msg`Tâches`),
      children: [
        {
          ...PATHS.TODOS,
          label: _(msg`Tâches`),
        },
        {
          ...PATHS.ARCHIVES,
          label: _(msg`Tâches archivées`),
        },
      ],
    },
  ];

  const focusItem = (index) => {
    const nextItem = menubarRef.current?.querySelector(
      `[data-item-id="${navItems[index].id}"]`,
    );
    nextItem?.focus();
  };

  const focusFirstSubmenuItem = (itemId) => {
    setTimeout(() => {
      const firstSubmenuItem = document.querySelector(
        `[data-submenu="${itemId}"] [role="menuitem"]:first-child`,
      );
      firstSubmenuItem?.focus();
    }, 0);
  };

  const handleKeyDown = (event, itemId, hasChildren = false) => {
    const items = navItems;
    const currentIndex = items.findIndex((item) => item.id === itemId);

    switch (event.key) {
      case "ArrowRight": {
        event.preventDefault();
        let nextIndex = 0;
        if (currentIndex < items.length - 1) {
          nextIndex = currentIndex + 1;
        }
        setActiveDropdown(null);
        focusItem(nextIndex);
        break;
      }

      case "ArrowLeft": {
        event.preventDefault();
        let previousIndex = items.length - 1;
        if (currentIndex > 0) {
          previousIndex = currentIndex - 1;
        }
        setActiveDropdown(null);
        focusItem(previousIndex);
        break;
      }

      case "ArrowDown":
        if (hasChildren) {
          event.preventDefault();
          setActiveDropdown(itemId);
          focusFirstSubmenuItem(itemId);
        }
        break;

      case "Enter":
      case " ":
        if (hasChildren) {
          event.preventDefault();
          if (activeDropdown === itemId) {
            setActiveDropdown(null);
          } else {
            setActiveDropdown(itemId);
            focusFirstSubmenuItem(itemId);
          }
        }
        break;

      case "Escape":
        setActiveDropdown(null);
        break;
    }
  };

  const handleSubmenuKeyDown = (event, parentId, children, currentIndex) => {
    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        let nextIndex = 0;
        if (currentIndex < children.length - 1) {
          nextIndex = currentIndex + 1;
        }
        const nextItem = document.querySelector(
          `[data-submenu="${parentId}"] [data-submenu-index="${nextIndex}"]`,
        );
        nextItem?.focus();
        break;
      }

      case "ArrowUp": {
        event.preventDefault();
        let previousIndex = children.length - 1;
        if (currentIndex > 0) {
          previousIndex = currentIndex - 1;
        }
        const previousItem = document.querySelector(
          `[data-submenu="${parentId}"] [data-submenu-index="${previousIndex}"]`,
        );
        previousItem?.focus();
        break;
      }

      case "ArrowLeft":
      case "Escape": {
        event.preventDefault();
        event.stopPropagation();
        setActiveDropdown(null);
        const parentItem = menubarRef.current?.querySelector(
          `[data-item-id="${parentId}"]`,
        );
        parentItem?.focus();
        break;
      }

      case "Tab":
        setActiveDropdown(null);
        break;
    }
  };

  // Fermeture des menus au clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menubarRef.current && !menubarRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest('[aria-label="Toggle menu"]')
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        <div
          ref={menubarRef}
          className="navbar-menubar"
          role="menubar"
          aria-label="Main menu"
        >
          {navItems.map((item) => (
            <div key={item.id} className="navbar-item">
              {item.children ? (
                <DropdownMenuItem
                  handleKeyDown={handleKeyDown}
                  handleSubmenuKeyDown={handleSubmenuKeyDown}
                  item={item}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              ) : (
                <RegularMenuItem item={item} handleKeyDown={handleKeyDown} />
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}