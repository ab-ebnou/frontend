import { useState, useRef, useEffect } from "react";
import { ChevronDown, ListCheck, Home } from "lucide-react";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { NavLink } from "react-router";
import { PATHS } from "../../path";
import "./Navbar.css";

function RegularMenuItem({ item, handleKeyDown }) {
  const Icon = item.icon;
  return (
    <NavLink
      data-item-id={item.id}
      to={item.href}
      className="navbar-link"
      role="menuitem"
      onKeyDown={(e) => handleKeyDown(e, item.id, false)}
    >
      <Icon className="navbar-icon" aria-hidden="true" />
      {item.label}
    </NavLink>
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
            onClick={() => setActiveDropdown(null)}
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

function DropdownMenuItem({
  handleSubmenuKeyDown,
  handleKeyDown,
  activeDropdown,
  setActiveDropdown,
  item,
}) {
  const Icon = item.icon;
  const isExpanded = activeDropdown === item.id;

  return (
    <>
      <button
        type="button"
        id={`menu-button-${item.id}`}
        data-item-id={item.id}
        className="navbar-button"
        role="menuitem"
        aria-haspopup="true"
        aria-expanded={isExpanded}
        onKeyDown={(e) => handleKeyDown(e, item.id, true)}
        onClick={() => setActiveDropdown(isExpanded ? null : item.id)}
        onMouseEnter={() => setActiveDropdown(item.id)}
      >
        <Icon className="navbar-icon" aria-hidden="true" />
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={`navbar-chevron ${isExpanded ? "navbar-chevron--rotated" : ""}`}
        />
      </button>

      {isExpanded && (
        <DropDownMenu
          handleSubmenuKeyDown={handleSubmenuKeyDown}
          setActiveDropdown={setActiveDropdown}
          item={item}
        />
      )}
    </>
  );
}

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const menubarRef = useRef(null);
  const { _ } = useLingui();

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
    const currentIndex = navItems.findIndex((item) => item.id === itemId);

    switch (event.key) {
      case "ArrowRight": {
        event.preventDefault();
        const nextIndex = currentIndex < navItems.length - 1 ? currentIndex + 1 : 0;
        setActiveDropdown(null);
        focusItem(nextIndex);
        break;
      }

      case "ArrowLeft": {
        event.preventDefault();
        const previousIndex = currentIndex > 0 ? currentIndex - 1 : navItems.length - 1;
        setActiveDropdown(null);
        focusItem(previousIndex);
        break;
      }

      case "ArrowDown": {
        if (hasChildren) {
          event.preventDefault();
          setActiveDropdown(itemId);
          focusFirstSubmenuItem(itemId);
        }
        break;
      }

      case "Enter":
      case " ": {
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
      }

      case "Escape": {
        setActiveDropdown(null);
        break;
      }

      default:
        break;
    }
  };

  const handleSubmenuKeyDown = (event, parentId, children, currentIndex) => {
    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        const nextIndex = currentIndex < children.length - 1 ? currentIndex + 1 : 0;
        const nextItem = document.querySelector(
          `[data-submenu="${parentId}"] [data-submenu-index="${nextIndex}"]`,
        );
        nextItem?.focus();
        break;
      }

      case "ArrowUp": {
        event.preventDefault();
        const previousIndex = currentIndex > 0 ? currentIndex - 1 : children.length - 1;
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

      case "Tab": {
        setActiveDropdown(null);
        break;
      }

      default:
        break;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menubarRef.current && !menubarRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar" aria-label={_(msg`Navigation principale`)}>
      <div className="navbar-container">
        <div
          ref={menubarRef}
          className="navbar-menubar"
          role="menubar"
          aria-label={_(msg`Menu principal`)}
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