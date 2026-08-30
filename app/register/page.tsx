"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    degree: "",
    graduationYear: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(
          result.message || "Registration failed. Please try again."
        );
      }

      router.push("/login");

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        college: "",
        degree: "",
        graduationYear: "",
        password: "",
      });

    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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
          <div className="mb-10 text-center">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Join Skill Tamil Nadu
            </div>

            <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Create Your{" "}
              <span className="gradient-text">
                Account
              </span>
            </h1>

            <p className="mx-auto max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
              Register with Skill Tamil Nadu and take the
              next step toward building your career.
            </p>

          </div>

          {/* Form Card */}
          <div className="rounded-3xl border border-border bg-surface/50 p-6 shadow-2xl backdrop-blur-xl sm:p-10">

            {success ? (
              <div className="py-12 text-center">

                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">

                  <svg
                    className="h-8 w-8 text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>

                </div>

                <h2 className="mb-3 text-2xl font-bold">
                  Registration Successful!
                </h2>

                <p className="text-text-secondary">
                  Welcome to Skill Tamil Nadu.
                  Your registration has been completed successfully.
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className="mt-6 text-sm font-medium text-accent hover:opacity-80"
                >
                  Register another account
                </button>

              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Name
                    <span className="ml-1 text-accent">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email
                    <span className="ml-1 text-accent">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone Number
                    <span className="ml-1 text-accent">*</span>
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                {/* College */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    College Name
                    <span className="ml-1 text-accent">*</span>
                  </label>

                  <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="Enter your college name"
                    required
                    className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                {/* Degree + Graduation Year */}
                <div className="grid gap-6 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Degree
                      <span className="ml-1 text-accent">*</span>
                    </label>

                    <input
                      type="text"
                      name="degree"
                      value={formData.degree}
                      onChange={handleChange}
                      placeholder="e.g. B.Tech IT"
                      required
                      className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Graduation Year
                      <span className="ml-1 text-accent">*</span>
                    </label>

                    <input
                      type="number"
                      name="graduationYear"
                      value={formData.graduationYear}
                      onChange={handleChange}
                      placeholder="e.g. 2027"
                      min="2000"
                      max="2100"
                      required
                      className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Password
                    <span className="ml-1 text-accent">*</span>
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    minLength={6}
                    required
                    className="h-12 w-full rounded-xl border border-border bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />

                  <p className="mt-2 text-xs text-text-secondary">
                    Password must contain at least 6 characters.
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-13 w-full items-center justify-center rounded-xl bg-gradient-to-r from-accent to-gradient-end px-8 py-3 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Account

                      <svg
                        className="ml-2 h-5 w-5"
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
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

            <p className="text-sm text-text-secondary">
              Already having account ?
            </p>

            <Link
              href="/login"
              className="mt-2 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Login →
            </Link>

          <p className="mt-6 text-center text-sm text-text-secondary">
            Skill Tamil Nadu — Skills for Success, Careers for Life.
          </p>

           

        </div>

      </div>
    </main>
  );
}
