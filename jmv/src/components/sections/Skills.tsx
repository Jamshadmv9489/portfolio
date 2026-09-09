"use client";

import {
  Atom,
  Braces,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Package,
  Send,
  Server,
  Terminal,
  Zap,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    description: "Building modern, responsive user interfaces.",
    skills: [
      { name: "React", icon: Atom },
      { name: "Next.js", icon: Layers },
      { name: "Tailwind CSS", icon: Code2 },
      { name: "Redux", icon: Zap },
      { name: "HTML5 / CSS3", icon: Globe },
    ],
  },
  {
    title: "Backend",
    description: "Developing scalable APIs and server-side applications.",
    skills: [
      { name: "Node.js", icon: Server },
      { name: "Express", icon: Terminal },
      { name: "MongoDB", icon: Database },
      { name: "REST APIs", icon: Braces },
    ],
  },
  {
    title: "Tools & Others",
    description: "Tools I use to build, test and ship projects.",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "Docker", icon: Package },
      { name: "Postman", icon: Send },
      { name: "Vercel", icon: Monitor },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
        relative overflow-hidden
        border-t border-zinc-200/70
        px-4 py-20 sm:px-6 lg:px-8 lg:py-28
        dark:border-zinc-800/70
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
            Skills & Technologies
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Technologies I use to
            <span className="ml-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
              build products.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            A collection of technologies and tools I use to design, develop and
            deploy modern web applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="
                group rounded-2xl
                border border-zinc-200
                bg-white p-6
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl hover:shadow-zinc-950/5
                dark:border-zinc-800
                dark:bg-zinc-950
                dark:hover:shadow-black/20
              "
            >
              {/* Category Header */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  {category.title}
                </h3>

                <p className="mt-1.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  {category.description}
                </p>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="
                        group/skill
                        flex items-center gap-3
                        rounded-xl
                        border border-zinc-200
                        bg-zinc-50
                        px-3 py-3
                        transition-all duration-200
                        hover:-translate-y-0.5
                        hover:border-violet-300
                        hover:bg-violet-50
                        dark:border-zinc-800
                        dark:bg-zinc-900/70
                        dark:hover:border-violet-800
                        dark:hover:bg-violet-950/30
                      "
                    >
                      <div
                        className="
                          flex h-9 w-9 shrink-0
                          items-center justify-center
                          rounded-lg
                          bg-white
                          text-zinc-600
                          shadow-sm
                          transition-all duration-200
                          group-hover/skill:bg-violet-600
                          group-hover/skill:text-white
                          dark:bg-zinc-800
                          dark:text-zinc-400
                          dark:group-hover/skill:bg-violet-500
                          dark:group-hover/skill:text-white
                        "
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      <span
                        className="
                          text-sm font-medium
                          text-zinc-700
                          transition-colors
                          group-hover/skill:text-violet-700
                          dark:text-zinc-300
                          dark:group-hover/skill:text-violet-300
                        "
                      >
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-8 flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />

          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            Always learning & experimenting
          </span>

          <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </section>
  );
}
