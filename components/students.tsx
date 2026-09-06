"use client";

import Image from "next/image";

const processSteps = [
  {
    number: "01",
    title: "Industrial Orientation",
    description:
      "Free program for 1st & 2nd year students introducing career pathways, industry expectations, and suitable courses.",
    gradient: "from-violet-500 to-purple-600",
    icon: (
      <svg
        className="h-9 w-9"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12h4m0 0V5m0 7h4m-4 0v7m7-14h7v5h-7V5zm0 7h7v7h-7v-7z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Career Guidance",
    description:
      "Awareness program for pre-final and final-year students to clarify career goals and choose suitable courses.",
    gradient: "from-blue-500 to-indigo-600",
    icon: (
      <svg
        className="h-9 w-9"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 19.5 9 15m0 0 3 3m-3-3 6-6m0 0h-3m3 0v3M3 21h18"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Validation Test",
    description:
      "Skill-based evaluation designed to identify student strengths and support optimal course and career mapping.",
    gradient: "from-emerald-500 to-teal-600",
    icon: (
      <svg
        className="h-9 w-9"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 5h6m-8 3h10M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m8 12 1.5 1.5L12 11m-4 5h5"
        />
      </svg>
    ),
  },
];

export default function StudentProcess() {
  return (
    <section
      id="student-process"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Our Student Journey
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Student Selection &{" "}
            <span className="gradient-text">Preparation Process</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
            We don&apos;t just teach — we prepare students for the real world
            through industry orientation, career guidance, and skill
            validation.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-stretch">
          {/* LEFT SIDE */}
          <div className="flex flex-col">
            {/* Image */}
            <div className="group relative overflow-hidden rounded-3xl border border-border bg-surface/50 p-2 shadow-2xl backdrop-blur-sm">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src="/images/student-orientation.jpeg"
                  alt="Students attending an industrial orientation program"
                  fill
                  priority
                  className="object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Image Label */}
                <div className="absolute bottom-5 left-5 rounded-xl border border-white/20 bg-black/30 px-4 py-2 backdrop-blur-md">
                  <p className="text-sm font-medium text-white">
                    Empowering Students Across Tamil Nadu
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-8">
              <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Skills for Success • Careers for Life
              </div>

              <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
                From{" "}
                <span className="gradient-text">Awareness</span> to{" "}
                <span className="gradient-text">Career Readiness</span>
              </h3>

              <p className="max-w-xl leading-7 text-text-secondary">
                Our structured approach helps students understand their
                opportunities, identify their strengths, explore relevant
                careers, and develop the skills required to succeed in the
                professional world.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col gap-5">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className="group relative flex-1 overflow-hidden rounded-3xl border border-border bg-surface/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface/70 sm:p-7"
              >
                {/* Background Gradient */}
                <div
                  className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${step.gradient} opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-20`}
                />

                <div className="relative flex h-full items-start gap-5">
                  {/* Number + Icon */}
                  <div className="flex shrink-0 flex-col items-center">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${step.gradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-105`}
                    >
                      {step.icon}
                    </div>

                    {index !== processSteps.length - 1 && (
                      <div className="mt-3 h-full min-h-[35px] w-px bg-gradient-to-b from-border to-transparent" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pt-1">
                    <div className="mb-1 text-xs font-semibold tracking-widest text-text-secondary">
                      STEP {step.number}
                    </div>

                    <h3 className="mb-3 text-xl font-bold text-foreground sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-6 text-text-secondary sm:text-base">
                      {step.description}
                    </p>

                    {/* Learn More */}
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      Learn more
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14m-6-6 6 6-6 6"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-border bg-surface/40 p-6 text-center backdrop-blur-sm sm:flex-row sm:text-left">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Ready to discover your career path?
            </h3>

            <p className="mt-1 text-sm text-text-secondary">
              Start with the right guidance and build skills for your future.
            </p>
          </div>

          <a
            href="#courses"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-accent to-gradient-end px-6 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:scale-[1.02] hover:opacity-90"
          >
            Explore Courses
            <svg
              className="ml-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}