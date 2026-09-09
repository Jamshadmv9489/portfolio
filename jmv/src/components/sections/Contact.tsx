"use client";

import { Copy, Check, Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";

const EMAIL = "hello@example.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connect your API / email service here.
    console.log("Form submitted");
  };

  return (
    <section
      id="contact"
      className="
        relative overflow-hidden
        border-t border-zinc-200/70
        px-4 py-20 sm:px-6 lg:px-8 lg:py-28
        dark:border-zinc-800/70
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
            Contact
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Let&apos;s build something
            <span className="ml-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
              great together.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Have a project in mind or want to discuss an idea? Send me a message
            and I&apos;ll get back to you.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Direct Contact */}
          <div>
            <div
              className="
                rounded-2xl
                border border-zinc-200
                bg-white p-6
                dark:border-zinc-800
                dark:bg-zinc-950
              "
            >
              <div
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-xl
                  bg-violet-500/10
                  text-violet-600
                  dark:text-violet-400
                "
              >
                <Mail className="h-5 w-5" />
              </div>

              <h3 className="mt-5 text-lg font-semibold text-zinc-950 dark:text-white">
                Email me directly
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                Prefer email? You can reach me directly at:
              </p>

              {/* Email + Copy */}
              <div
                className="
                  mt-5 flex items-center gap-2
                  rounded-xl
                  border border-zinc-200
                  bg-zinc-50
                  p-2
                  dark:border-zinc-800
                  dark:bg-zinc-900
                "
              >
                <span className="min-w-0 flex-1 truncate px-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {EMAIL}
                </span>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="
                    inline-flex h-9 shrink-0
                    items-center gap-2
                    rounded-lg
                    bg-zinc-950
                    px-3
                    text-xs font-medium
                    text-white
                    transition-all
                    hover:bg-zinc-800
                    active:scale-95
                    dark:bg-white
                    dark:text-zinc-950
                    dark:hover:bg-zinc-200
                  "
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Availability */}
            <div
              className="
                mt-4 flex items-center gap-3
                rounded-2xl
                border border-emerald-200
                bg-emerald-50
                p-5
                dark:border-emerald-900/60
                dark:bg-emerald-950/30
              "
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>

              <div>
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  Available for freelance work
                </p>

                <p className="mt-0.5 text-xs text-emerald-600/80 dark:text-emerald-500/70">
                  Open to new projects and collaborations.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="
              rounded-2xl
              border border-zinc-200
              bg-white p-6 sm:p-8
              dark:border-zinc-800
              dark:bg-zinc-950
            "
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                  className="
                    h-11 w-full rounded-xl
                    border border-zinc-200
                    bg-zinc-50
                    px-4 text-sm
                    text-zinc-950
                    outline-none
                    transition
                    placeholder:text-zinc-400
                    focus:border-violet-500
                    focus:ring-4 focus:ring-violet-500/10
                    dark:border-zinc-800
                    dark:bg-zinc-900
                    dark:text-white
                  "
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="
                    h-11 w-full rounded-xl
                    border border-zinc-200
                    bg-zinc-50
                    px-4 text-sm
                    text-zinc-950
                    outline-none
                    transition
                    placeholder:text-zinc-400
                    focus:border-violet-500
                    focus:ring-4 focus:ring-violet-500/10
                    dark:border-zinc-800
                    dark:bg-zinc-900
                    dark:text-white
                  "
                />
              </div>

              {/* Subject */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  className="
                    h-11 w-full rounded-xl
                    border border-zinc-200
                    bg-zinc-50
                    px-4 text-sm
                    text-zinc-950
                    outline-none
                    transition
                    placeholder:text-zinc-400
                    focus:border-violet-500
                    focus:ring-4 focus:ring-violet-500/10
                    dark:border-zinc-800
                    dark:bg-zinc-900
                    dark:text-white
                  "
                />
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell me about your project..."
                  required
                  className="
                    w-full resize-none rounded-xl
                    border border-zinc-200
                    bg-zinc-50
                    px-4 py-3
                    text-sm
                    text-zinc-950
                    outline-none
                    transition
                    placeholder:text-zinc-400
                    focus:border-violet-500
                    focus:ring-4 focus:ring-violet-500/10
                    dark:border-zinc-800
                    dark:bg-zinc-900
                    dark:text-white
                  "
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="
                group mt-5
                inline-flex h-11 w-full
                items-center justify-center gap-2
                rounded-xl
                bg-gradient-to-r
                from-violet-600
                via-fuchsia-600
                to-cyan-500
                text-sm font-semibold
                text-white
                shadow-lg shadow-violet-500/20
                transition-all duration-200
                hover:-translate-y-0.5
                hover:shadow-xl hover:shadow-violet-500/25
                active:scale-[0.98]
              "
            >
              Send Message
              <Send
                className="
                  h-4 w-4
                  transition-transform duration-200
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
