"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="relative mx-auto max-w-6xl">
        {/* Navbar */}
        <div
          className="
            flex h-16 items-center justify-between
            rounded-2xl
            border border-zinc-200/80
          bg-white/50
            px-4
            shadow-sm
            backdrop-blur-xl
            dark:border-zinc-800/80
            dark:bg-zinc-950/80
          "
        >
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden items-center lg:flex">
            <NavLinks />
          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />

            <Link
              href="/resume.pdf"
              download
              className="
                group
                inline-flex h-10 items-center gap-1.5
                rounded-xl
                bg-zinc-950
                px-4
                text-sm font-medium text-white
                shadow-sm
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-zinc-800
                hover:shadow-md
                dark:bg-white
                dark:text-zinc-950
                dark:hover:bg-zinc-200
              "
            >
              Resume
              <ArrowUpRight
                className="
                  h-3.5 w-3.5
                  transition-transform duration-200
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />

            {/* Menu / Close Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="
                flex h-10 w-10 items-center justify-center
                rounded-xl
                border border-zinc-200
                bg-zinc-50
                text-zinc-700
                transition-all duration-200
                hover:bg-zinc-100
                active:scale-95
                dark:border-zinc-800
                dark:bg-zinc-900
                dark:text-zinc-300
                dark:hover:bg-zinc-800
              "
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}
