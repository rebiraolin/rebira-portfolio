"use client";

import { CV } from "@/lib/content";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* Private browsing: the choice lasts until the page closes. */
  }
}

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper">
      <nav
        aria-label="Main"
        className="wrap flex min-h-16 items-center justify-between gap-4"
      >
        <a href="#top" className="font-display text-lg font-semibold">
          Rebira Oli
        </a>
        <ul className="flex items-center gap-1 text-[0.95rem] sm:gap-3">
          {[
            ["Work", "#work"],
            ["Background", "#background"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <li key={href} className={href === "#background" ? "hidden sm:block" : ""}>
              <a href={href} className="block px-2 py-2.5 hover:text-green">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={CV} target="_blank" rel="noopener" className="block px-2 py-2.5 hover:text-green">
              CV
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Switch between light and dark"
              className="grid size-11 cursor-pointer place-items-center rounded hover:text-green"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
              </svg>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
