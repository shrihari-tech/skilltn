"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function PartnerWithUsPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    collegeName: "",
    collegePhone: "",
    collegeEmail: "",
    state: "",
    city: "",
    spocName: "",
    spocEmail: "",
    spocPhone: "",
    spocDepartment: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          action: "college-partnership",

          collegeName: formData.collegeName,
          collegePhone: formData.collegePhone,
          collegeEmail: formData.collegeEmail,

          state: formData.state,
          city: formData.city,

          spocName: formData.spocName,
          spocEmail: formData.spocEmail,
          spocPhone: formData.spocPhone,
          spocDepartment: formData.spocDepartment,
        }),
      }
    );

    const result = await response.json();

    console.log("API Response:", result);

    if (!result.success) {
      throw new Error(
        result.message || result.error || "Something went wrong"
      );
    }

    setSubmitted(true);

    setFormData({
      collegeName: "",
      collegePhone: "",
      collegeEmail: "",
      state: "",
      city: "",
      spocName: "",
      spocEmail: "",
      spocPhone: "",
      spocDepartment: "",
    });

  } catch (error) {

    console.error(error);

    setError(
      error instanceof Error
        ? error.message
        : "Unable to submit the form"
    );

  } finally {

    setLoading(false);

  }
};


  if (submitted) {
    return (
      <main className="min-h-screen bg-background px-6 pt-28 pb-16">

        <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center">

          <div className="w-full rounded-2xl border border-border bg-surface p-8 text-center shadow-xl sm:p-12">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-gradient-end">

              <svg
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m5 12 4 4L19 6"
                />
              </svg>

            </div>


            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Thank You for Reaching Out!
            </h1>


            <p className="mx-auto mt-4 max-w-lg text-text-secondary">
              We have received your college partnership
              request. Our team will get in touch with
              you shortly.
            </p>


            <Link
              href="/"
              className="mt-8 inline-flex rounded-lg bg-gradient-to-r from-accent to-gradient-end px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Back to Home
            </Link>

          </div>

        </div>

      </main>
    );
  }


  return (
    <main className="min-h-screen bg-background px-6 pt-28 pb-16">

      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-10 text-center">

          <span className="inline-flex rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-text-secondary">
            For Colleges & Institutions
          </span>


          <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Partner With Us
          </h1>


          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
            Let's work together to empower students with
            the skills, career guidance and opportunities
            they need to succeed.
          </p>

        </div>


        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-surface p-6 shadow-xl sm:p-8 lg:p-10"
        >

          {/* College Details */}
          <div>

            <h2 className="text-xl font-semibold text-foreground">
              College Details
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Tell us about your institution.
            </p>


            <div className="mt-6 grid gap-5 md:grid-cols-2">

              {/* College Name */}
              <div className="md:col-span-2">
                <label
                  htmlFor="collegeName"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  College Name
                </label>

                <input
                  id="collegeName"
                  name="collegeName"
                  type="text"
                  required
                  value={formData.collegeName}
                  onChange={handleChange}
                  placeholder="Enter college name"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* College Phone */}
              <div>
                <label
                  htmlFor="collegePhone"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  College Phone
                </label>

                <input
                  id="collegePhone"
                  name="collegePhone"
                  type="tel"
                  required
                  value={formData.collegePhone}
                  onChange={handleChange}
                  placeholder="Enter college phone number"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* College Email */}
              <div>
                <label
                  htmlFor="collegeEmail"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  College Email
                </label>

                <input
                  id="collegeEmail"
                  name="collegeEmail"
                  type="email"
                  required
                  value={formData.collegeEmail}
                  onChange={handleChange}
                  placeholder="college@example.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* State */}
              <div>
                <label
                  htmlFor="state"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  State
                </label>

                <input
                  id="state"
                  name="state"
                  type="text"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* City */}
              <div>
                <label
                  htmlFor="city"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  City
                </label>

                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>

            </div>

          </div>


          {/* Divider */}
          <div className="my-10 h-px bg-border" />


          {/* SPOC Details */}
          <div>

            <h2 className="text-xl font-semibold text-foreground">
              SPOC Details
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Provide the details of the primary point of
              contact from your institution.
            </p>


            <div className="mt-6 grid gap-5 md:grid-cols-2">

              {/* SPOC Name */}
              <div>
                <label
                  htmlFor="spocName"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  SPOC Name
                </label>

                <input
                  id="spocName"
                  name="spocName"
                  type="text"
                  required
                  value={formData.spocName}
                  onChange={handleChange}
                  placeholder="Enter SPOC name"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* SPOC Email */}
              <div>
                <label
                  htmlFor="spocEmail"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  SPOC Email
                </label>

                <input
                  id="spocEmail"
                  name="spocEmail"
                  type="email"
                  required
                  value={formData.spocEmail}
                  onChange={handleChange}
                  placeholder="spoc@example.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* SPOC Phone */}
              <div>
                <label
                  htmlFor="spocPhone"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Phone Number
                </label>

                <input
                  id="spocPhone"
                  name="spocPhone"
                  type="tel"
                  required
                  value={formData.spocPhone}
                  onChange={handleChange}
                  placeholder="Enter SPOC phone number"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>


              {/* Department */}
              <div>
                <label
                  htmlFor="spocDepartment"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Department
                </label>

                <input
                  id="spocDepartment"
                  name="spocDepartment"
                  type="text"
                  required
                  value={formData.spocDepartment}
                  onChange={handleChange}
                  placeholder="Eg. Training & Placement"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>

            </div>

          </div>


          {/* Submit */}
          <div className="mt-10 flex flex-col items-center">

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-accent to-gradient-end px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-56"
            >
              {loading
                ? "Submitting..."
                : "Submit Partnership Request"}
            </button>


            <p className="mt-4 text-center text-xs text-text-secondary">
              Our team will contact you after reviewing
              your partnership request.
            </p>

          </div>

        </form>

      </div>

    </main>
  );
}

