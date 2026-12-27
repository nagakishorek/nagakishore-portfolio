"use client";

import { useState } from "react";

const menuItems = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3">
      <div className="glass-panel mx-auto max-w-7xl rounded-2xl">
        <div className="flex items-center justify-between px-5 sm:px-7 py-3.5">
          <a href="#home" className="flex items-center gap-3" aria-label="Naga Kishore home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-sm font-black text-blue-300">
              NK
            </span>
            <span className="text-base sm:text-lg font-bold tracking-tight text-white">
              Naga Kishore<span className="text-blue-400">.</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-xl px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition"
              >
                {item}
              </a>
            ))}
          </nav>

          <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:bg-blue-400 transition">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden rounded-xl border border-slate-700 px-3 py-2 text-white"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile navigation" className="md:hidden border-t border-white/10 px-4 py-3">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}