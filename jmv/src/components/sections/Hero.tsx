"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:your@email.com",
    icon: FaEnvelope,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        overflow-hidden
        px-4
        py-16
        sm:px-6
        sm:py-20
        md:py-24
        lg:px-8
        lg:py-28
        xl:py-32
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[300px]
          w-[300px]
          -translate-x-1/2
          rounded-full
          bg-violet-500/10
          blur-3xl
          sm:h-[400px]
          sm:w-[400px]
          md:h-[500px]
          md:w-[500px]
        "
      />

      {/* Container */}
      <div
        className="
          relative
          mx-auto
          w-full
          max-w-6xl
        "
      >
        <div
          className="
            grid
            items-center
            gap-12
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-16
          "
        >
          {/* ================= LEFT CONTENT ================= */}
          <div className="min-w-0">
            {/* Availability */}
            <div
              className="
                mb-5
                inline-flex
                max-w-full
                items-center
                gap-2
                rounded-full
                border
                border-zinc-200
                bg-white/70
                px-3
                py-1.5
                text-xs
                font-medium
                text-zinc-600
                backdrop-blur-sm
                dark:border-zinc-800
                dark:bg-zinc-900/70
                dark:text-zinc-400
              "
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className="
                    absolute
                    inline-flex
                    h-full
                    w-full
                    animate-ping
                    rounded-full
                    bg-emerald-400
                    opacity-75
                  "
                />

                <span
                  className="
                    relative
                    inline-flex
                    h-2
                    w-2
                    rounded-full
                    bg-emerald-500
                  "
                />
              </span>

              <span className="truncate">Available for freelance work</span>
            </div>

            {/* Heading */}
            <h1
              className="
                max-w-3xl
                text-4xl
                font-bold
                leading-[1.08]
                tracking-tight
                text-zinc-950
                sm:text-5xl
                md:text-6xl
                lg:text-6xl
                xl:text-7xl
                dark:text-white
              "
            >
              Full Stack Developer
              <br />
              <span className="text-zinc-400 dark:text-zinc-600">
                crafting modern
              </span>{" "}
              <span
                className="
                  bg-gradient-to-r
                  from-violet-600
                  via-fuchsia-600
                  to-cyan-500
                  bg-clip-text
                  text-transparent
                "
              >
                web experiences.
              </span>
            </h1>

            {/* Bio */}
            <p
              className="
                mt-5
                max-w-xl
                text-sm
                leading-6
                text-zinc-600
                sm:mt-6
                sm:text-base
                sm:leading-7
                md:text-lg
                dark:text-zinc-400
              "
            >
              I build fast, scalable and user-focused web applications using
              modern technologies, with a focus on clean code, thoughtful UI and
              great user experiences.
            </p>

            {/* CTA Buttons */}
            <div
              className="
                mt-7
                flex
                flex-col
                gap-3
                sm:mt-8
                sm:flex-row
              "
            >
              <Link
                href="#projects"
                className="
                  group
                  inline-flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-zinc-950
                  px-6
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-zinc-800
                  hover:shadow-lg
                  sm:w-auto
                  dark:bg-white
                  dark:text-zinc-950
                  dark:hover:bg-zinc-200
                "
              >
                View Projects
                <FiArrowDown
                  className="
                    h-4
                    w-4
                    transition-transform
                    duration-200
                    group-hover:translate-y-0.5
                  "
                />
              </Link>

              <Link
                href="#contact"
                className="
                  group
                  inline-flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-zinc-200
                  bg-white/70
                  px-6
                  text-sm
                  font-semibold
                  text-zinc-900
                  backdrop-blur-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:bg-zinc-100
                  sm:w-auto
                  dark:border-zinc-800
                  dark:bg-zinc-900/70
                  dark:text-white
                  dark:hover:bg-zinc-800
                "
              >
                Contact Me
                <FiArrowUpRight
                  className="
                    h-4
                    w-4
                    transition-transform
                    duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>
            </div>

            {/* Social Links */}
            <div
              className="
                mt-8
                flex
                flex-wrap
                items-center
                gap-4
                border-t
                border-zinc-200
                pt-5
                sm:mt-9
                sm:gap-5
                sm:pt-6
                dark:border-zinc-800
              "
            >
              <span
                className="
                  text-xs
                  font-medium
                  text-zinc-400
                "
              >
                Connect
              </span>

              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={social.label}
                      href={social.href}
                      target={social.label !== "Email" ? "_blank" : undefined}
                      rel={
                        social.label !== "Email"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-lg
                        text-zinc-500
                        transition-all
                        duration-200
                        hover:bg-zinc-100
                        hover:text-zinc-950
                        dark:text-zinc-500
                        dark:hover:bg-zinc-900
                        dark:hover:text-white
                      "
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================= RIGHT CODE CARD ================= */}
          <div
            className="
              relative
              mx-auto
              w-full
              max-w-lg
              lg:max-w-none
            "
          >
            {/* Glow */}
            <div
              className="
                absolute
                inset-8
                rounded-full
                bg-violet-500/20
                blur-3xl
                sm:inset-10
              "
            />

            {/* Browser Card */}
            <div
              className="
                relative
                overflow-hidden
                rounded-2xl
                border
                border-zinc-200
                bg-white/80
                shadow-2xl
                shadow-zinc-950/10
                backdrop-blur-xl
                dark:border-zinc-800
                dark:bg-zinc-950/80
                dark:shadow-black/30
              "
            >
              {/* Browser Header */}
              <div
                className="
                  flex
                  h-11
                  items-center
                  gap-2
                  border-b
                  border-zinc-200
                  px-3
                  sm:h-12
                  sm:px-4
                  dark:border-zinc-800
                "
              >
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />

                <div
                  className="
                    ml-2
                    h-6
                    min-w-0
                    flex-1
                    rounded-md
                    bg-zinc-100
                    sm:ml-3
                    dark:bg-zinc-900
                  "
                />
              </div>

              {/* Code */}
              <div className="p-4 sm:p-6 md:p-8">
                <div className="mb-4 flex items-center gap-2 sm:mb-6">
                  <span className="text-xs text-zinc-400">developer.ts</span>
                </div>

                <pre
                  className="
                    max-w-full
                    overflow-x-auto
                    font-mono
                    text-[10px]
                    leading-6
                    sm:text-xs
                    sm:leading-7
                    md:text-sm
                  "
                >
                  <code>
                    <span className="text-violet-600 dark:text-violet-400">
                      const
                    </span>{" "}
                    <span className="text-zinc-900 dark:text-white">
                      developer
                    </span>{" "}
                    = {"{"}
                    {"\n"}
                    {"  "}
                    <span className="text-cyan-600 dark:text-cyan-400">
                      name
                    </span>
                    :{" "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "John"
                    </span>
                    ,{"\n"}
                    {"  "}
                    <span className="text-cyan-600 dark:text-cyan-400">
                      role
                    </span>
                    :{" "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "Full Stack Developer"
                    </span>
                    ,{"\n"}
                    {"  "}
                    <span className="text-cyan-600 dark:text-cyan-400">
                      stack
                    </span>
                    : [{"\n"}
                    {"    "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "Next.js"
                    </span>
                    ,{"\n"}
                    {"    "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "TypeScript"
                    </span>
                    ,{"\n"}
                    {"    "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "Node.js"
                    </span>
                    ,{"\n"}
                    {"    "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "PostgreSQL"
                    </span>
                    {"\n"}
                    {"  "}],{"\n"}
                    {"  "}
                    <span className="text-cyan-600 dark:text-cyan-400">
                      passion
                    </span>
                    :{" "}
                    <span className="text-fuchsia-600 dark:text-fuchsia-400">
                      "Building great products"
                    </span>
                    {"\n"}
                    {"}"};
                  </code>
                </pre>

                {/* Bottom Status */}
                <div
                  className="
                    mt-6
                    flex
                    flex-col
                    items-start
                    gap-3
                    border-t
                    border-zinc-200
                    pt-4
                    sm:mt-8
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                    sm:pt-5
                    dark:border-zinc-800
                  "
                >
                  <span className="text-xs text-zinc-400">
                    Available to build
                  </span>

                  <span
                    className="
                      flex
                      items-center
                      gap-2
                      text-xs
                      font-medium
                      text-zinc-600
                      dark:text-zinc-300
                    "
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    New projects
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
