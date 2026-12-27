"use client";

import { useState } from "react";

const menuItems = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/70 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <a href="#home" className="text-xl font-bold text-blue-500" aria-label="Naga Kishore home">
          Naga Kishore
        </a>

        <nav aria-label="Main navigation" className="hidden md:flex gap-8">
          {menuItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-blue-400 transition">
              {item}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="md:hidden bg-gray-900 px-6 pb-6">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-gray-300 hover:text-blue-400"
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}