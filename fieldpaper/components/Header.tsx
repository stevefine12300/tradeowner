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
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>
          <span className="font-bold text-xl text-slate-900">FieldPaper</span>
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
            onClick={() => scrollTo("faq")}
            className="hover:text-slate-900 transition-colors"
          >
            FAQ
          </button>
        </nav>

        {/* CTA */}
        <button
          onClick={() => scrollTo("waitlist")}
          className="hidden md:inline-flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          Get Early Access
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
            onClick={() => scrollTo("faq")}
            className="text-left text-slate-600 hover:text-slate-900"
          >
            FAQ
          </button>
          <button
            onClick={() => scrollTo("waitlist")}
            className="w-full px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg text-center"
          >
            Get Early Access
          </button>
        </div>
      )}
    </header>
  );
}
