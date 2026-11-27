// "use client";

// import { useState } from "react";
// import Link from "next/link";

// const navLinks = [
//   { label: "Home", href: "/" },
//   { label: "Courses", href: "#courses" },
//   { label: "Features", href: "#features" },
//   { label: "Docs", href: "/docs" },
// ];

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);

//   return (
//     <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
//       <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
//         <Link href="/" className="flex items-center gap-2">
//           {/* <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-light to-accent">
//             <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 9.96 15.66m-5.7-.814a48.668 48.668 0 0 0-1.632 5.848m9.336-9.336a48.668 48.668 0 0 0-5.848-1.632m5.848 1.632a48.668 48.668 0 0 1 5.848 1.632m-9.336 9.336a48.668 48.668 0 0 0 1.632-5.848" />
//             </svg>
//           </div> */}
//           {/* <span className="text-lg font-bold text-foreground"> */}
//            <img src="/images/logo.jpeg" alt="TN Skill" className="h-12 w-12" />
//             {/* Skill<span className="gradient-text">Tamil Nadu</span> */}
//           {/* </span> */}
         
//         </Link>

//         <nav className="hidden items-center gap-1 md:flex">
//           {navLinks.map((link) => (
//             <Link
//               key={link.label}
//               href={link.href}
//               className="rounded-md px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
//             >
//               {link.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="hidden items-center gap-3 md:flex">
//           <Link
//             href="/docs"
//             className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-light"
//           >
//             Documentation
//           </Link>
//           <Link
//             href="/register"
//             className="rounded-lg bg-gradient-to-r from-accent to-gradient-end px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
//           >
//             Get Free Certficate
//           </Link>
//         </div>

//         <button
//           onClick={() => setMobileOpen(!mobileOpen)}
//           className="rounded-md p-2 text-text-secondary hover:text-foreground md:hidden"
//         >
//           {mobileOpen ? (
//             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           ) : (
//             <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
//             </svg>
//           )}
//         </button>
//       </div>

//       {mobileOpen && (
//         <div className="border-t border-border bg-background px-6 py-4 md:hidden">
//           <nav className="flex flex-col gap-2">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.label}
//                 href={link.href}
//                 onClick={() => setMobileOpen(false)}
//                 className="rounded-md px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-light hover:text-foreground"
//               >
//                 {link.label}
//               </Link>
//             ))}
//             <div className="mt-3 flex flex-col gap-2">
//               <Link
//                 href="/docs"
//                 className="rounded-lg border border-border px-4 py-2 text-center text-sm font-medium text-foreground transition-colors hover:bg-surface-light"
//               >
//                 Documentation
//               </Link>
//               <Link
//                 href="/register"
//                 onClick={() => setMobileOpen(false)}
//                 className="rounded-lg bg-gradient-to-r from-accent to-gradient-end px-4 py-2 text-center text-sm font-semibold text-white"
//               >
//                 Register
//               </Link>
//             </div>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "#courses" },
  { label: "Features", href: "#features" },
  // { label: "Docs", href: "/docs" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/images/logo.jpeg"
            alt="TN Skill"
            className="h-16 w-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-md px-3 py-2 text-base font-medium text-text-secondary transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Buttons */}
        <div className="hidden items-center gap-3 md:flex">

          {/* Contact Us */}
          <div
            className="relative"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg border border-border px-4 py-2 text-base font-medium text-foreground transition-colors hover:bg-surface-light"
            >
              Contact Us

              <svg
                className={`h-5 w-5 transition-transform duration-200 ${
                  contactOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>

            {/* Contact Dropdown */}
            {contactOpen && (
              <div className="absolute right-0 top-full pt-2">
                <div className="w-72 overflow-hidden rounded-xl border border-border bg-background shadow-2xl">

                  {/* Partner With Us */}
                  <Link
                    href="/partner-with-us"
                    className="block px-5 py-4 transition-colors hover:bg-surface-light"
                  >
                    <div className="text-sm font-semibold text-foreground">
                      Partner With Us
                    </div>

                    <div className="mt-1 text-xs leading-relaxed text-text-secondary">
                      Partner your college with Skill Tamil Nadu
                    </div>
                  </Link>

                  {/* Career Guidance */}
                  <Link
                    href="/register"
                    className="block border-t border-border px-5 py-4 transition-colors hover:bg-surface-light"
                  >
                    <div className="text-sm font-semibold text-foreground">
                      Get Career Guidance
                    </div>

                    <div className="mt-1 text-xs leading-relaxed text-text-secondary">
                      Get guidance and build your career
                    </div>
                  </Link>

                </div>
              </div>
            )}
          </div>

          {/* Get Free Certificate */}
          <Link
            href="/register"
            className="rounded-lg bg-gradient-to-r from-accent to-gradient-end px-4 py-2 text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Get Free Certificate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-md p-2 text-text-secondary hover:text-foreground md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2">

            {/* Mobile Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-text-secondary transition-colors hover:bg-surface-light hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Contact Us */}
            <div className="mt-2 border-t border-border pt-3">

              <button
                type="button"
                onClick={() => setContactOpen(!contactOpen)}
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-surface-light"
              >
                <span>Contact Us</span>

                <svg
                  className={`h-5 w-5 transition-transform duration-200 ${
                    contactOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              {/* Mobile Contact Options */}
              {contactOpen && (
                <div className="mt-2 ml-3 flex flex-col border-l border-border">

                  <Link
                    href="/partner-with-us"
                    onClick={() => {
                      setMobileOpen(false);
                      setContactOpen(false);
                    }}
                    className="px-4 py-3 text-sm text-text-secondary transition-colors hover:bg-surface-light hover:text-foreground"
                  >
                    <div className="font-medium text-foreground">
                      Partner With Us
                    </div>

                    <div className="mt-1 text-xs text-text-secondary">
                      Partner your college with Skill Tamil Nadu
                    </div>
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => {
                      setMobileOpen(false);
                      setContactOpen(false);
                    }}
                    className="border-t border-border px-4 py-3 text-sm text-text-secondary transition-colors hover:bg-surface-light hover:text-foreground"
                  >
                    <div className="font-medium text-foreground">
                      Get Career Guidance
                    </div>

                    <div className="mt-1 text-xs text-text-secondary">
                      Get guidance and build your career
                    </div>
                  </Link>

                </div>
              )}
            </div>

            {/* Mobile Certificate Button */}
            <div className="mt-3">
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg bg-gradient-to-r from-accent to-gradient-end px-4 py-2.5 text-center text-base font-semibold text-white transition-opacity hover:opacity-90"
              >
                Get Free Certificate
              </Link>
            </div>

          </nav>
        </div>
      )}
    </header>
  );
}