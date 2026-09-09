"use client";

import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope
} from "react-icons/fa";

import { FaArrowUp } from "react-icons/fa";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/username",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/username",
    icon: FaLinkedin,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/username",
    icon: FaTwitter,
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: FaEnvelope,
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="
        border-t border-zinc-200
        px-4 py-8
        dark:border-zinc-800
      "
    >
      <div
        className="
          mx-auto flex max-w-6xl
          flex-col gap-6
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        {/* Copyright */}
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} John.dev. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-2">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <Link
                key={social.label}
                href={social.href}
                target={
                  social.href.startsWith("mailto:") ? undefined : "_blank"
                }
                rel={
                  social.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={social.label}
                className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-lg
                  border border-zinc-200
                  bg-white
                  text-zinc-500
                  transition-all duration-200
                  hover:-translate-y-0.5
                  hover:border-violet-300
                  hover:bg-violet-50
                  hover:text-violet-600
                  dark:border-zinc-800
                  dark:bg-zinc-950
                  dark:text-zinc-400
                  dark:hover:border-violet-800
                  dark:hover:bg-violet-950/30
                  dark:hover:text-violet-400
                "
              >
                <Icon className="h-4 w-4" />
              </Link>
            );
          })}
        </div>

        {/* Scroll To Top */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="
            group
            flex h-9 w-9
            items-center justify-center
            self-end
            rounded-lg
            border border-zinc-200
            bg-white
            text-zinc-600
            transition-all duration-200
            hover:-translate-y-1
            hover:border-violet-300
            hover:text-violet-600
            dark:border-zinc-800
            dark:bg-zinc-950
            dark:text-zinc-400
            dark:hover:border-violet-800
            dark:hover:text-violet-400
            sm:self-auto
          "
        >
          <FaArrowUp
            className="
              h-4 w-4
              transition-transform duration-200
              group-hover:-translate-y-0.5
            "
          />
        </button>
      </div>
    </footer>
  );
}
