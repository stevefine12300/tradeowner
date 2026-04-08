"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
          </div>
          <span className="font-bold text-xl text-slate-900">TradeOwner</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          <button
            onClick={() => scrollTo("how-it-works")}
            className="hover:text-slate-900 transition-colors"
          >
            How it works
          </button>
          <button
            onClick={() => scrollTo("features")}
            className="hover:text-slate-900 transition-colors"
          >
            Features
          </button>
          <button
            onClick={() => scrollTo("pricing")}
            className="hover:text-slate-900 transition-colors"
          >
            Pricing
          </button>
        </nav>

        {/* CTA */}
        <button
          onClick={() => scrollTo("trial")}
          className="hidden md:inline-flex items-center px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          Start free trial
        </button>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 flex flex-col gap-4 text-sm">
          <button
            onClick={() => scrollTo("how-it-works")}
            className="text-left text-slate-600 hover:text-slate-900"
          >
            How it works
          </button>
          <button
            onClick={() => scrollTo("features")}
            className="text-left text-slate-600 hover:text-slate-900"
          >
            Features
          </button>
          <button
            onClick={() => scrollTo("pricing")}
            className="text-left text-slate-600 hover:text-slate-900"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollTo("trial")}
            className="w-full px-4 py-2 bg-slate-900 text-white font-semibold rounded-lg text-center"
          >
            Start free trial
          </button>
        </div>
      )}
    </header>
  );
}
