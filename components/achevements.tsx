"use client";

const achievements = [
  {
    value: "500+",
    label: "Workshops & Seminars",
    description: "Industry-focused workshops and awareness programs conducted.",
    gradient: "from-violet-500 to-purple-600",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.75a3 3 0 100-6 3 3 0 000 6zM5.25 21v-1.5a6.75 6.75 0 0113.5 0V21M3 10.5h18M6 10.5V18m12-7.5V18"
        />
      </svg>
    ),
  },
  {
    value: "50+",
    label: "Industries Covered",
    description: "Exposure to diverse industries and emerging career opportunities.",
    gradient: "from-blue-500 to-indigo-600",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M8 9h1m-1 3h1m6-3h1m-1 3h1"
        />
      </svg>
    ),
  },
  {
    value: "300+",
    label: "Institutes Reached",
    description: "Partnering with colleges and institutions across Tamil Nadu.",
    gradient: "from-emerald-500 to-teal-600",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 14.25L3 9l9-5.25L21 9l-9 5.25z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 11.25v5.25c0 1.657 2.35 3 5.25 3s5.25-1.343 5.25-3v-5.25"
        />
      </svg>
    ),
  },
  {
    value: "15K+",
    label: "Students Reached",
    description: "Students empowered with career and industry awareness.",
    gradient: "from-amber-500 to-orange-600",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.789-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
        />
      </svg>
    ),
  },
];

const institutes = [
  "Kongunadu Arts and Science College",
  "S.N.M.V. College of Arts and Science",
  "A.G. Arts and Science College",
  "N.G.P. Arts and Science College",
  "Hindusthan College of Arts and Science",
  "Sri Krishna Arts and Science College",
  "Nirmala College for Women",
  "Tiruppur Kumaran College for Women",
  "Park’s College",
  "Dr. R.V. Arts and Science College",
  "Angappa College of Arts and Science",
  "CMS College of Science and Commerce",
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Our Achievements
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Making an{" "}
            <span className="gradient-text">Impact</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
            Our journey is measured by the students we empower, institutions
            we reach, and industry connections we build across Tamil Nadu.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.label}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-accent/40"
            >
              {/* Glow */}
              <div
                className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${achievement.gradient} opacity-10 blur-3xl transition-opacity group-hover:opacity-25`}
              />

              <div className="relative">
                {/* Icon */}
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${achievement.gradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  {achievement.icon}
                </div>

                {/* Number */}
                <div className="mb-1 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                  {achievement.value}
                </div>

                {/* Label */}
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {achievement.label}
                </h3>

                {/* Description */}
                <p className="text-sm leading-6 text-text-secondary">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Institutes Section */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-surface/40 backdrop-blur-md">

          {/* Section Title */}
          <div className="border-b border-border bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-transparent px-6 py-7 text-center sm:px-10">
            <div className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              2024 — 2026
            </div>

            <h3 className="text-2xl font-bold sm:text-3xl">
              Institutes We&apos;ve Reached
            </h3>

            <p className="mx-auto mt-2 max-w-2xl text-sm text-text-secondary">
              A partial list of institutions where Skill Tamil Nadu has
              conducted programs and created industry awareness.
            </p>
          </div>

          {/* Institute List */}
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {institutes.map((institute, index) => (
              <div
                key={institute}
                className="group flex items-center gap-4 bg-surface/70 px-6 py-5 transition-colors hover:bg-surface-light"
              >
                {/* Number */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-gradient-end/20 text-xs font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Institute */}
                <span className="text-sm font-medium leading-5 text-text-secondary transition-colors group-hover:text-foreground">
                  {institute}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-border px-6 py-6 text-center">
            <p className="text-sm text-text-secondary">
              And many more institutions across{" "}
              <span className="font-semibold text-foreground">
                Tamil Nadu
              </span>
            </p>
          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-border" />

            <span className="text-sm font-medium text-text-secondary">
              Building the future, one student at a time
            </span>

            <div className="h-px w-10 bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
}