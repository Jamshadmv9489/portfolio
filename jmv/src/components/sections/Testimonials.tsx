"use client";

import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Working with John was a great experience. He understood our requirements quickly and delivered a clean, responsive website that exceeded our expectations.",
    name: "Alex Johnson",
    role: "Founder",
    company: "TechFlow",
    initials: "AJ",
  },
  {
    quote:
      "John is a reliable developer who pays close attention to both functionality and UI details. The project was delivered on time and the communication was excellent.",
    name: "Sarah Williams",
    role: "Product Manager",
    company: "Nova Labs",
    initials: "SW",
  },
  {
    quote:
      "The quality of work and problem-solving ability really stood out. John transformed our idea into a modern and easy-to-use web application.",
    name: "Michael Davis",
    role: "Team Lead",
    company: "Vertex Solutions",
    initials: "MD",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="
        relative overflow-hidden
        border-t border-zinc-200/70
        px-4 py-20 sm:px-6 lg:px-8 lg:py-28
        dark:border-zinc-800/70
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
            Testimonials
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            What people say
            <span className="ml-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
              about my work.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Feedback from clients and collaborators I&apos;ve had the
            opportunity to work with.
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="
                group relative
                rounded-2xl
                border border-zinc-200
                bg-white
                p-6
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl hover:shadow-zinc-950/5
                dark:border-zinc-800
                dark:bg-zinc-950
                dark:hover:shadow-black/20
              "
            >
              {/* Quote Icon */}
              <div
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-xl
                  bg-violet-500/10
                  text-violet-600
                  dark:text-violet-400
                "
              >
                <Quote className="h-5 w-5" />
              </div>

              {/* Stars */}
              <div className="mt-5 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-current text-amber-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mt-5 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Divider */}
              <div className="my-6 h-px bg-zinc-200 dark:bg-zinc-800" />

              {/* Client */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="
                    flex h-11 w-11
                    shrink-0
                    items-center justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-violet-600
                    via-fuchsia-600
                    to-cyan-500
                    text-xs font-bold
                    text-white
                  "
                >
                  {testimonial.initials}
                </div>

                {/* Details */}
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                    {testimonial.name}
                  </h3>

                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Hover Glow */}
              <div
                className="
                  pointer-events-none
                  absolute -right-8 -top-8
                  h-24 w-24
                  rounded-full
                  bg-violet-500/10
                  blur-3xl
                  opacity-0
                  transition-opacity duration-300
                  group-hover:opacity-100
                "
              />
            </article>
          ))}
        </div>

        {/* Bottom Social Proof */}
        <div className="mt-10 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Trusted by clients and teams to build reliable digital products.
          </p>
        </div>
      </div>
    </section>
  );
}
