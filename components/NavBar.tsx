"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-dark-800 bg-dark-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-mono font-bold text-lg text-white">
              Bengkel Koding
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-1">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/input">Input Data</NavLink>
            <NavLink href="/gallery">Gallery</NavLink>
          </div>

          {/* Hamburger Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-800 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-dark-800 bg-dark-900/95 backdrop-blur-md">
          <div className="px-4 py-3 flex flex-col gap-1">
            <MobileNavLink href="/" onClick={() => setOpen(false)}>
              Home
            </MobileNavLink>
            <MobileNavLink href="/input" onClick={() => setOpen(false)}>
              Input Data
            </MobileNavLink>
            <MobileNavLink href="/gallery" onClick={() => setOpen(false)}>
              Gallery
            </MobileNavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ---------- Reusable Components ---------- */

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-dark-800 transition-colors"
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-800 transition-colors"
    >
      {children}
    </Link>
  );
}
