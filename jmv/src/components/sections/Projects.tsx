"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "QR Menu & Ordering System",
    description:
      "A digital restaurant ordering platform that lets customers scan a QR code, browse the menu, add items to cart and place orders without waiting for a waiter.",
    image: "/images/projects/qr-menu.png",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Socket.IO"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/qr-menu",
  },
  {
    title: "Real-Time Chat App",
    description:
      "A real-time messaging application with authentication, persistent sessions and one-to-one conversations for fast and reliable communication.",
    image: "/images/projects/chat-app.png",
    technologies: ["React", "Node.js", "MongoDB", "Socket.IO"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/chat-app",
  },
  {
    title: "AI SaaS Landing Page",
    description:
      "A modern SaaS landing page designed to help AI startups present their product, highlight features and convert visitors into users.",
    image: "/images/projects/ai-saas.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/ai-saas",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        relative overflow-hidden
        border-t border-zinc-200/70
        px-4 py-20 sm:px-6 lg:px-8 lg:py-28
        dark:border-zinc-800/70
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
              Featured Projects
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Things I&apos;ve
              <span className="ml-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
                built.
              </span>
            </h2>

            <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              A selection of projects where I turned ideas and real-world
              problems into functional digital products.
            </p>
          </div>

          <Link
            href="https://github.com/username"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex w-fit items-center gap-2
              text-sm font-medium
              text-zinc-600
              transition-colors
              hover:text-violet-600
              dark:text-zinc-400
              dark:hover:text-violet-400
            "
          >
            View GitHub
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="
                group overflow-hidden
                rounded-2xl
                border border-zinc-200
                bg-white
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl hover:shadow-zinc-950/5
                dark:border-zinc-800
                dark:bg-zinc-950
                dark:hover:shadow-black/20
              "
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="
                    object-cover
                    transition-transform duration-500
                    group-hover:scale-[1.03]
                  "
                />

                {/* Image Overlay */}
                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-zinc-950/30
                    via-transparent
                    to-transparent
                    opacity-0
                    transition-opacity duration-300
                    group-hover:opacity-100
                  "
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="
                        rounded-lg
                        border border-zinc-200
                        bg-zinc-50
                        px-2.5 py-1.5
                        text-xs font-medium
                        text-zinc-600
                        dark:border-zinc-800
                        dark:bg-zinc-900
                        dark:text-zinc-400
                      "
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-3">
                  {/* Live Demo */}
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group/button
                      inline-flex h-10 items-center gap-2
                      rounded-xl
                      bg-zinc-950
                      px-4
                      text-sm font-medium
                      text-white
                      transition-all duration-200
                      hover:bg-zinc-800
                      dark:bg-white
                      dark:text-zinc-950
                      dark:hover:bg-zinc-200
                    "
                  >
                    Live Demo
                    <ArrowUpRight
                      className="
                        h-4 w-4
                        transition-transform duration-200
                        group-hover/button:-translate-y-0.5
                        group-hover/button:translate-x-0.5
                      "
                    />
                  </Link>

                  {/* GitHub */}
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} GitHub repository`}
                    className="
                      inline-flex h-10 w-10
                      items-center justify-center
                      rounded-xl
                      border border-zinc-200
                      bg-white
                      text-zinc-700
                      transition-all duration-200
                      hover:-translate-y-0.5
                      hover:border-zinc-300
                      hover:bg-zinc-100
                      dark:border-zinc-800
                      dark:bg-zinc-950
                      dark:text-zinc-300
                      dark:hover:bg-zinc-900
                    "
                  >
                    <FaGithub className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
