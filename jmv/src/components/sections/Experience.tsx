"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  Award,
} from "lucide-react";

const experiences = [
  {
    company: "Company Name",
    role: "Full Stack Developer",
    period: "2024 – Present",
    description:
      "Working on modern web applications and developing scalable frontend and backend solutions.",
    achievements: [
      "Built responsive web applications using React and Next.js.",
      "Developed REST APIs using Node.js and Express.",
      "Improved application performance and user experience.",
    ],
  },
  {
    company: "Previous Company",
    role: "Frontend Developer",
    period: "2023 – 2024",
    description:
      "Focused on building clean, responsive and user-friendly interfaces for web applications.",
    achievements: [
      "Developed reusable React components and UI systems.",
      "Implemented responsive designs using Tailwind CSS.",
      "Collaborated with designers to improve overall product experience.",
    ],
  },
];

const education = [
  {
    title: "Bachelor's Degree",
    institution: "University / College Name",
    period: "2020 – 2023",
    type: "Degree",
  },
  {
    title: "Full Stack Web Development",
    institution: "Online Learning Platform",
    period: "2023",
    type: "Course",
  },
  {
    title: "React & Next.js Certification",
    institution: "Online Learning Platform",
    period: "2024",
    type: "Certification",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        relative overflow-hidden
        border-t border-zinc-200/70
        px-4 py-20 sm:px-6 lg:px-8 lg:py-28
        dark:border-zinc-800/70
      "
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14 max-w-2xl">
          <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
            Experience & Education
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            My professional
            <span className="ml-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-transparent">
              journey.
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            A timeline of my work experience, education and continuous learning
            journey.
          </p>
        </div>

        {/* Work Experience */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Work Experience
              </h3>

              <p className="text-sm text-zinc-500">
                Where I&apos;ve worked and what I&apos;ve contributed.
              </p>
            </div>
          </div>

          <div className="relative ml-5 border-l border-zinc-200 pl-8 dark:border-zinc-800">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.company}-${experience.role}`}
                className={`relative ${
                  index !== experiences.length - 1 ? "pb-10" : ""
                }`}
              >
                {/* Timeline Dot */}
                <span
                  className="
                    absolute -left-[2.35rem] top-1
                    h-3 w-3 rounded-full
                    border-2 border-white
                    bg-violet-500
                    ring-4 ring-violet-500/10
                    dark:border-zinc-950
                  "
                />

                <div
                  className="
                    rounded-2xl
                    border border-zinc-200
                    bg-white p-6
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:shadow-lg hover:shadow-zinc-950/5
                    dark:border-zinc-800
                    dark:bg-zinc-950
                    dark:hover:shadow-black/20
                  "
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-zinc-950 dark:text-white">
                        {experience.role}
                      </h4>

                      <p className="mt-1 font-medium text-violet-600 dark:text-violet-400">
                        {experience.company}
                      </p>
                    </div>

                    <div
                      className="
                        inline-flex w-fit items-center gap-2
                        rounded-lg
                        bg-zinc-100
                        px-3 py-1.5
                        text-xs font-medium
                        text-zinc-500
                        dark:bg-zinc-900
                        dark:text-zinc-400
                      "
                    >
                      <CalendarDays className="h-3.5 w-3.5" />
                      {experience.period}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {experience.description}
                  </p>

                  {/* Achievements */}
                  <ul className="mt-5 space-y-3">
                    {experience.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex gap-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <GraduationCap className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Education & Certifications
              </h3>

              <p className="text-sm text-zinc-500">
                My academic background and professional learning.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {education.map((item) => (
              <div
                key={`${item.title}-${item.institution}`}
                className="
                  group
                  rounded-2xl
                  border border-zinc-200
                  bg-white p-5
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-violet-200
                  hover:shadow-lg hover:shadow-zinc-950/5
                  dark:border-zinc-800
                  dark:bg-zinc-950
                  dark:hover:border-violet-900
                  dark:hover:shadow-black/20
                "
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-xl
                      bg-zinc-100
                      text-zinc-600
                      transition-colors
                      group-hover:bg-violet-500
                      group-hover:text-white
                      dark:bg-zinc-900
                      dark:text-zinc-400
                    "
                  >
                    {item.type === "Degree" ? (
                      <GraduationCap className="h-5 w-5" />
                    ) : (
                      <Award className="h-5 w-5" />
                    )}
                  </div>

                  <span className="text-xs font-medium text-zinc-400">
                    {item.period}
                  </span>
                </div>

                <h4 className="mt-5 text-base font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  {item.institution}
                </p>

                <span
                  className="
                    mt-4 inline-flex
                    rounded-lg
                    bg-violet-50
                    px-2.5 py-1
                    text-xs font-medium
                    text-violet-600
                    dark:bg-violet-950/30
                    dark:text-violet-400
                  "
                >
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
