// "use client";

// import { useEffect, useState } from "react";

// const GOOGLE_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbyHmhlE60dqPCz63lfLV1PqeIhAYKLlWPt3fvrzv3zvEq06L5jqBZuXEhjDYeWvnVvupA/exec";

// type Reel = {
//   id: number;
//   title: string;
//   url: string;
// };

// export default function InstagramReels() {
//   const [reels, setReels] = useState<Reel[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadReels() {
//       try {
//         const response = await fetch(GOOGLE_SCRIPT_URL);

//         const data = await response.json();

//         if (data.success) {
//           setReels(data.reels);
//         }
//       } catch (error) {
//         console.error("Failed to load Instagram reels:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadReels();
//   }, []);

//   if (loading) {
//     return (
//       <section className="py-24">
//         <div className="mx-auto max-w-7xl px-6 text-center">
//           <p className="text-text-secondary">
//             Loading latest reels...
//           </p>
//         </div>
//       </section>
//     );
//   }

//   if (!reels.length) {
//     return null;
//   }

//   return (
//     <section
//       id="reels"
//       className="relative overflow-hidden py-24"
//     >
//       {/* Background glow */}
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[130px]" />

//         <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[130px]" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-7xl px-6">

//         {/* Heading */}
//         <div className="mx-auto mb-12 max-w-3xl text-center">

//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
//             <span className="h-2 w-2 rounded-full bg-pink-500" />

//             Follow Our Journey
//           </div>

//           <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
//             Latest{" "}
//             <span className="gradient-text">
//               Reels & Updates
//             </span>
//           </h2>

//           <p className="mx-auto max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
//             Explore our latest workshops, student activities,
//             career guidance programs and updates from Skill Tamil Nadu.
//           </p>
//         </div>

//         {/* Reels */}
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

//           {reels.map((reel) => (
//             <a
//               key={reel.id}
//               href={reel.url}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group overflow-hidden rounded-2xl border border-border bg-surface/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-accent/40"
//             >
//               {/* Instagram iframe */}
//               <div className="relative aspect-[9/16] overflow-hidden bg-black">

//                 <iframe
//                   src={`${reel.url.replace(/\/$/, "")}/embed`}
//                   className="absolute left-0 top-0 h-full w-full"
//                   frameBorder="0"
//                   scrolling="no"
//                   allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
//                   title={reel.title}
//                 />

//               </div>

//               {/* Title */}
//               <div className="p-5">
//                 <h3 className="line-clamp-2 font-semibold text-foreground">
//                   {reel.title}
//                 </h3>

//                 <div className="mt-3 flex items-center gap-2 text-sm text-accent">
//                   View on Instagram

//                   <svg
//                     className="h-4 w-4 transition-transform group-hover:translate-x-1"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M5 12h14m-6-6 6 6-6 6"
//                     />
//                   </svg>
//                 </div>
//               </div>
//             </a>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// }

"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyHmhlE60dqPCz63lfLV1PqeIhAYKLlWPt3fvrzv3zvEq06L5jqBZuXEhjDYeWvnVvupA/exec";

type Reel = {
  id: number;
  title: string;
  url: string;
};

export default function InstagramReels() {
  const [reels, setReels] = useState<Reel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadReels() {
      try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        console.log("Instagram API:", data);

        if (!data.success) {
          throw new Error(data.error || "Failed to load reels");
        }

        setReels(data.reels || []);
      } catch (error) {
        console.error("Failed to load Instagram reels:", error);
        setError("Unable to load Instagram reels.");
      } finally {
        setLoading(false);
      }
    }

    loadReels();
  }, []);

  /*
   * Load Instagram embed.js
   */
  useEffect(() => {
    if (!reels.length) return;

    const existingScript = document.querySelector(
      'script[src="https://www.instagram.com/embed.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");

      script.src = "https://www.instagram.com/embed.js";
      script.async = true;

      script.onload = () => {
        if (window.instgrm) {
          window.instgrm.Embeds.process();
        }
      };

      document.body.appendChild(script);
    } else {
      setTimeout(() => {
        if (window.instgrm) {
          window.instgrm.Embeds.process();
        }
      }, 500);
    }
  }, [reels]);

  if (loading) {
    return (
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-border border-t-accent" />

          <p className="text-text-secondary">
            Loading latest reels...
          </p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-red-400">{error}</p>
        </div>
      </section>
    );
  }

  if (!reels.length) {
    return null;
  }

  return (
    <section
      id="reels"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-pink-500" />

            Follow Our Journey
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Latest{" "}
            <span className="gradient-text">
              Reels & Updates
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
            Explore our latest workshops, student activities,
            career guidance programs and updates from Skill Tamil Nadu.
          </p>
        </div>

        {/* Reels */}
        {/* <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"> */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="group overflow-hidden rounded-2xl border border-border bg-surface/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-accent/40"
            >
              {/* Instagram Reel */}
              <div className="flex justify-center overflow-hidden bg-black">

                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={reel.url}
                  data-instgrm-version="14"
                  style={{
                    background: "#000",
                    border: 0,
                    margin: 0,
                    maxWidth: "540px",
                    minWidth: "326px",
                    width: "100%",
                  }}
                >
                  <div
                    style={{
                      padding: "16px",
                    }}
                  >
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#ffffff",
                        textDecoration: "none",
                      }}
                    >
                      View this Reel on Instagram
                    </a>
                  </div>
                </blockquote>

              </div>

              {/* Title */}
              <div className="p-5">

                <h3 className="line-clamp-2 font-semibold text-foreground">
                  {reel.title}
                </h3>

                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm text-accent"
                >
                  View on Instagram

                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}