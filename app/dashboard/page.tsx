"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type User = {
  name: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  graduationYear: string;
};

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(
      "skillTamilNaduUser"
    );

    if (!storedUser) {
      router.replace("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (error) {
      console.error("Invalid user data:", error);

      localStorage.removeItem(
        "skillTamilNaduUser"
      );

      router.replace("/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem(
      "skillTamilNaduUser"
    );

    router.push("/login");
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />

          <p className="text-sm text-text-secondary">
            Loading dashboard...
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background pt-16">

      {/* =====================================================
          BACKGROUND GLOW
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-[10%] top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

        <div className="absolute right-[10%] top-[40%] h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />

        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[140px]" />

      </div>


      {/* =====================================================
          DASHBOARD CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">

        {/* =================================================
            TOP HEADER
        ================================================== */}

        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

          <div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">

              <span className="h-2 w-2 rounded-full bg-green-400" />

              Student Dashboard

            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">

              Welcome,{" "}

              <span className="gradient-text">
                {user.name}
              </span>

              👋

            </h1>

            <p className="mt-2 text-text-secondary">

              Your career journey starts here.

            </p>

          </div>


          {/* Logout */}

          <button
            onClick={handleLogout}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface/50 px-5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
          >

            <svg
              className="mr-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3-3H9m0 0l3-3m-3 3l3 3"
              />
            </svg>

            Logout

          </button>

        </div>


        {/* =================================================
            PROFILE CARD
        ================================================== */}

        <section className="mb-8 overflow-hidden rounded-3xl border border-border bg-surface/50 backdrop-blur-xl">

          {/* Profile Header */}

          <div className="border-b border-border p-6 sm:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

              {/* Avatar */}

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-gradient-end text-3xl font-bold text-white shadow-lg shadow-accent/20">

                {user.name
                  .charAt(0)
                  .toUpperCase()}

              </div>


              <div>

                <p className="mb-1 text-sm text-text-secondary">
                  Welcome back
                </p>

                <h2 className="text-2xl font-bold">
                  {user.name}
                </h2>

                <p className="mt-1 text-sm text-text-secondary">
                  {user.email}
                </p>

              </div>

            </div>

          </div>


          {/* Profile Details */}

          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">

            <ProfileItem
              icon="phone"
              title="Phone Number"
              value={user.phone}
            />

            <ProfileItem
              icon="college"
              title="College"
              value={user.college}
            />

            <ProfileItem
              icon="degree"
              title="Degree"
              value={user.degree}
            />

            <ProfileItem
              icon="calendar"
              title="Graduation Year"
              value={user.graduationYear}
            />

            <ProfileItem
              icon="email"
              title="Email"
              value={user.email}
            />

            <ProfileItem
              icon="student"
              title="Student Status"
              value="Active Student"
            />

          </div>

        </section>


        {/* =================================================
            QUICK ACTIONS
        ================================================== */}

        <div className="mb-6">

          <h2 className="text-xl font-bold">
            Quick Access
          </h2>

          <p className="mt-1 text-sm text-text-secondary">
            Explore everything Skill Tamil Nadu has to offer.
          </p>

        </div>


        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {/* Courses */}

          <DashboardCard
            icon="courses"
            title="Explore Courses"
            description="Discover IT and Non-IT courses that match your career goals."
            href="/#courses"
            label="View Courses"
          />


          {/* Career */}

          <DashboardCard
            icon="career"
            title="Career Guidance"
            description="Find the right career path and develop industry-ready skills."
            href="/#features"
            label="Explore Guidance"
          />


          {/* Reels */}

          <DashboardCard
            icon="reels"
            title="Latest Reels"
            description="Watch our latest workshops, events and student activities."
            href="/#reels"
            label="Watch Reels"
          />

        </div>


        {/* =================================================
            CAREER MESSAGE
        ================================================== */}

        <section className="mt-8 rounded-3xl border border-accent/20 bg-gradient-to-r from-accent/10 via-purple-500/5 to-indigo-500/10 p-6 sm:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>

              <div className="mb-3 flex items-center gap-2">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-gradient-end text-white">

                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                    />
                  </svg>

                </div>

                <span className="font-semibold">
                  Build Your Future
                </span>

              </div>

              <h2 className="text-2xl font-bold">

                Skills for Success,
                <span className="gradient-text">
                  {" "}Careers for Life.
                </span>

              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">

                Continue learning, explore new opportunities
                and build the skills you need for your dream career.

              </p>

            </div>


            <Link
              href="/#courses"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-accent to-gradient-end px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-opacity hover:opacity-90"
            >

              Start Learning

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
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>

            </Link>

          </div>

        </section>


        {/* Footer */}

        <div className="mt-10 border-t border-border pt-6 text-center">

          <p className="text-sm text-text-secondary">

            © {new Date().getFullYear()}{" "}

            <span className="font-medium text-foreground">
              Skill Tamil Nadu
            </span>

            . Skills for Success, Careers for Life.

          </p>

        </div>

      </div>

    </main>
  );
}


/* =========================================================
   PROFILE ITEM
========================================================= */

function ProfileItem({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) {

  return (

    <div className="bg-surface/60 p-5">

      <div className="flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">

          {icon === "phone" && (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.45-.112-.912.057-1.163.424l-.97 1.293c-.35.465-.986.63-1.497.398a12.035 12.035 0 01-6.706-6.706c-.233-.511-.067-1.147.398-1.497l1.293-.97c.366-.251.536-.713.424-1.163L7.198 3.802A1.125 1.125 0 006.107 2.95H4.5A2.25 2.25 0 002.25 5.2v1.55z"
              />
            </svg>
          )}

          {icon === "college" && (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 21h16.5M4.5 18.75V10.5m15 8.25V10.5M7.5 21V10.5m4.5 10.5V10.5m4.5 10.5V10.5M3 7.5l9-4.5 9 4.5M5.25 7.5h13.5"
              />
            </svg>
          )}

          {icon === "degree" && (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.26 10.147L12 6l7.74 4.147M4.26 10.147v5.706L12 20l7.74-4.147v-5.706M4.26 10.147L12 14.25l7.74-4.103M12 6v8.25"
              />
            </svg>
          )}

          {icon === "calendar" && (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 8.25h18M4.5 5.25h15A1.5 1.5 0 0121 6.75v12A1.5 1.5 0 0119.5 20.25h-15A1.5 1.5 0 013 18.75v-12a1.5 1.5 0 011.5-1.5z"
              />
            </svg>
          )}

          {icon === "email" && (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615A2.25 2.25 0 012.25 6.993V6.75"
              />
            </svg>
          )}

          {icon === "student" && (
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.789-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z"
              />
            </svg>
          )}

        </div>


        <div className="min-w-0">

          <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
            {title}
          </p>

          <p className="mt-1 truncate text-sm font-semibold text-foreground">
            {value}
          </p>

        </div>

      </div>

    </div>
  );
}


/* =========================================================
   DASHBOARD CARD
========================================================= */

function DashboardCard({
  icon,
  title,
  description,
  href,
  label,
}: {
  icon: string;
  title: string;
  description: string;
  href: string;
  label: string;
}) {

  return (

    <Link
      href={href}
      className="group rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
    >

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-gradient-end text-white shadow-lg">

        {icon === "courses" && (
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
            />
          </svg>
        )}

        {icon === "career" && (
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
            />
          </svg>
        )}

        {icon === "reels" && (
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7.5 3h9A4.5 4.5 0 0121 7.5v9a4.5 4.5 0 01-4.5 4.5h-9A4.5 4.5 0 013 16.5v-9A4.5 4.5 0 017.5 3z"
            />

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 8.5l5 3.5-5 3.5v-7z"
            />
          </svg>
        )}

      </div>


      <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent">
        {title}
      </h3>


      <p className="mb-5 text-sm leading-6 text-text-secondary">
        {description}
      </p>


      <div className="flex items-center text-sm font-semibold text-accent">

        {label}

        <svg
          className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
          />
        </svg>

      </div>

    </Link>
  );
}