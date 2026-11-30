import { useEffect, useRef, useState } from "react";
import { Monogram } from "./Icon";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Project 100", "project100"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <a
          className="brand"
          href="#home"
          onClick={() => setOpen(false)}
        >
          <Monogram />
          <span>
            DAVID KAIRU{" "}<span className="brand-sub">SOFTWARE ENGINEERING</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          ref={button}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={open ? "navigation is-open" : "navigation"}
        >
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
