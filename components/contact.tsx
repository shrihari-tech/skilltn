"use client";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden pt-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

        <div className="absolute bottom-20 right-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl items-center justify-center px-6 py-16">
        <div className="w-full max-w-3xl">

          {/* Heading */}
          <div className="mb-12 text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Get in Touch
            </div>

            <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Contact{" "}
              <span className="gradient-text">Us</span>
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
              For enquiries, career guidance, training programs, and
              partnership opportunities, feel free to get in touch with us.
            </p>
          </div>

          {/* Contact Card */}
          <div className="rounded-3xl border border-border bg-surface/50 p-8 shadow-2xl backdrop-blur-xl sm:p-12">

            {/* Contact Person */}
            <div className="text-center">

              {/* Profile Icon */}
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-gradient-end text-white shadow-lg shadow-accent/25">
                <svg
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75a17.933 17.933 0 01-7.499-1.632z"
                  />
                </svg>
              </div>

              {/* Name */}
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Mr. Clement S Sudharson
              </h2>

              {/* Designation */}
              <p className="mt-2 text-base font-medium text-accent sm:text-lg">
                Chief Growth Officer
              </p>

              {/* Divider */}
              <div className="mx-auto my-8 h-px w-full max-w-md bg-border" />

              {/* Email */}
              <div className="mx-auto max-w-md">
                <p className="mb-3 text-sm font-medium uppercase tracking-wider text-text-secondary">
                  Email
                </p>

                <a
                  href="mailto:skilltamilnadu@gmail.com"
                  className="group inline-flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 px-5 py-4 text-base font-semibold text-foreground transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 sm:text-lg"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.92l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.92V6.75"
                      />
                    </svg>
                  </span>

                  <span className="break-all">
                    skilltamilnadu@gmail.com
                  </span>

                  <svg
                    className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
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
          </div>

          {/* Footer Text */}
          <p className="mt-8 text-center text-sm text-text-secondary">
            Skill Tamil Nadu — Skills for Success, Careers for Life.
          </p>
        </div>
      </div>
    </main>
  );
}