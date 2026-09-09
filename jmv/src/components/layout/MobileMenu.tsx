"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { navLinks } from "@/data/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="
        absolute left-0 right-0 top-[calc(100%+0.5rem)]
        lg:hidden
      "
    >
      <div
        className="
          overflow-hidden
          rounded-2xl
          border border-zinc-200
          bg-white
          p-2
          shadow-xl shadow-zinc-950/10
          dark:border-zinc-800
          dark:bg-zinc-950
          dark:shadow-black/30
        "
      >
        {/* Navigation */}
        <nav className="space-y-1">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="
                group
                flex items-center justify-between
                rounded-xl
                px-4 py-3.5
                text-sm font-medium
                text-zinc-600
                transition-all duration-200
                hover:bg-zinc-100
                hover:text-zinc-950
                dark:text-zinc-400
                dark:hover:bg-zinc-900
                dark:hover:text-white
              "
            >
              <span className="flex items-center gap-3">
                <span
                  className="
                    text-[10px]
                    font-medium
                    tabular-nums
                    text-zinc-400
                    dark:text-zinc-600
                  "
                >
                  0{index + 1}
                </span>

                <span>{link.label}</span>
              </span>

              <ArrowUpRight
                className="
                  h-4 w-4
                  text-zinc-400
                  opacity-0
                  transition-all duration-200
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                  group-hover:opacity-100
                  dark:text-zinc-500
                "
              />
            </Link>
          ))}
        </nav>

        {/* Resume */}
        <div className="mt-2 border-t border-zinc-200 pt-2 dark:border-zinc-800">
          <Link
            href="/resume.pdf"
            download
            onClick={onClose}
            className="
              group
              flex h-11 w-full
              items-center justify-center gap-2
              rounded-xl
              bg-zinc-950
              text-sm font-semibold
              text-white
              transition-all duration-200
              hover:bg-zinc-800
              active:scale-[0.98]
              dark:bg-white
              dark:text-zinc-950
              dark:hover:bg-zinc-200
            "
          >
            Download Resume
            <ArrowUpRight
              className="
                h-4 w-4
                transition-transform duration-200
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
