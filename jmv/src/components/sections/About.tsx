"use client";

import { BriefcaseBusiness, Code2, Users, Sparkles } from "lucide-react";

const stats = [
  {
    value: "3+",
    label: "Years of Experience",
    icon: BriefcaseBusiness,
  },
  {
    value: "20+",
    label: "Projects Completed",
    icon: Code2,
  },
  {
    value: "10+",
    label: "Happy Clients",
    icon: Users,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        border-t
        border-zinc-200/70
        px-4
        py-20
        sm:px-6
        lg:px-8
        lg:py-28
        dark:border-zinc-800/70
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <span
            className="
              text-sm
              font-semibold
              text-violet-600
              dark:text-violet-400
            "
          >
            About Me
          </span>

          <h2
            className="
              mt-3
              text-3xl
              font-bold
              tracking-tight
              text-zinc-950
              sm:text-4xl
              dark:text-white
            "
          >
            Turning ideas into
            <span
              className="
                ml-2
                bg-gradient-to-r
                from-violet-600
                via-fuchsia-600
                to-cyan-500
                bg-clip-text
                text-transparent
              "
            >
              digital experiences.
            </span>
          </h2>
        </div>

        {/* Main Grid */}
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Story */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-violet-500/10
                  text-violet-600
                  dark:bg-violet-500/10
                  dark:text-violet-400
                "
              >
                <Sparkles className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                My Journey
              </h3>
            </div>

            <div className="space-y-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              <p>
                My journey into coding started with curiosity about how websites
                and applications work. What began as a simple interest gradually
                turned into a passion for building useful digital products.
              </p>

              <p>
                Today, I work as a full-stack developer, creating modern,
                responsive and scalable web applications. I enjoy solving
                problems, learning new technologies and turning ideas into
                products people can actually use.
              </p>

              <p>
                My main focus is writing clean code while creating interfaces
                that feel simple, fast and intuitive.
              </p>
            </div>

            {/* Current Status */}
            <div
              className="
                mt-8
                inline-flex
                items-center
                gap-3
                rounded-xl
                border
                border-emerald-200
                bg-emerald-50
                px-4
                py-3
                dark:border-emerald-900/60
                dark:bg-emerald-950/30
              "
            >
              <span className="relative flex h-2.5 w-2.5">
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
                    h-2.5
                    w-2.5
                    rounded-full
                    bg-emerald-500
                  "
                />
              </span>

              <div>
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  Available for freelance work
                </p>

                <p className="mt-0.5 text-xs text-emerald-600/80 dark:text-emerald-500/70">
                  Open to exciting new projects
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-zinc-200
                    bg-white
                    p-5
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-lg
                    hover:shadow-zinc-950/5
                    dark:border-zinc-800
                    dark:bg-zinc-950
                    dark:hover:shadow-black/20
                  "
                >
                  {/* Hover Glow */}
                  <div
                    className="
                      pointer-events-none
                      absolute
                      -right-10
                      -top-10
                      h-24
                      w-24
                      rounded-full
                      bg-violet-500/10
                      blur-2xl
                      opacity-0
                      transition-opacity
                      duration-300
                      group-hover:opacity-100
                    "
                  />

                  <div className="relative flex items-center gap-4">
                    <div
                      className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-zinc-100
                        text-zinc-600
                        dark:bg-zinc-900
                        dark:text-zinc-400
                      "
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <p
                        className="
                          text-2xl
                          font-bold
                          tracking-tight
                          text-zinc-950
                          dark:text-white
                        "
                      >
                        {stat.value}
                      </p>

                      <p className="mt-0.5 text-sm text-zinc-500">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
