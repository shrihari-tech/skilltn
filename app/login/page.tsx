// "use client";

// import { FormEvent, useState } from "react";
// import { useRouter } from "next/navigation";

// const GOOGLE_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

// export default function LoginPage() {

//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (
//     e: FormEvent<HTMLFormElement>
//   ) => {

//     e.preventDefault();

//     setLoading(true);
//     setError("");

//     try {

//       const url =
//         `${GOOGLE_SCRIPT_URL}` +
//         `?action=login` +
//         `&email=${encodeURIComponent(email)}` +
//         `&password=${encodeURIComponent(password)}`;

//      const response = await fetch("/api/login", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify({
//     email,
//     password,
//   }),
// });

//       const data =
//         await response.json();

//       console.log("Login response:", data);

//       if (!data.success) {
//         throw new Error(
//           data.message ||
//           "Invalid email or password."
//         );
//       }

//       if (!data.user) {
//         throw new Error("User data not returned from server.");
//       }

//       // Store logged-in user
//       localStorage.setItem(
//         "skillTamilNaduUser",
//         JSON.stringify(data.user)
//       );

//       // Go to dashboard
//       router.push("/dashboard");

//     } catch (error) {

//       console.error(error);

//       setError(
//         error instanceof Error
//           ? error.message
//           : "Login failed."
//       );

//     } finally {

//       setLoading(false);

//     }
//   };

//   return (
//     <main className="relative min-h-screen overflow-hidden pt-24">

//       {/* Background Glow */}
//       <div className="pointer-events-none absolute inset-0">

//         <div className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

//         <div className="absolute bottom-20 right-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />

//       </div>

//       <div className="relative z-10 flex min-h-[calc(100vh-6rem)] items-center justify-center px-6 py-16">

//         <div className="w-full max-w-md">

//           {/* Heading */}

//           <div className="mb-10 text-center">

//             <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">

//               <span className="h-2 w-2 rounded-full bg-green-400" />

//               Welcome Back

//             </div>

//             <h1 className="mb-4 text-4xl font-extrabold tracking-tight">

//               Login to{" "}

//               <span className="gradient-text">
//                 Skill Tamil Nadu
//               </span>

//             </h1>

//             <p className="text-text-secondary">
//               Sign in to continue to your dashboard.
//             </p>

//           </div>


//           {/* Login Card */}

//           <div className="rounded-3xl border border-border bg-surface/50 p-6 shadow-2xl backdrop-blur-xl sm:p-8">

//             <form
//               onSubmit={handleSubmit}
//               className="space-y-6"
//             >

//               {/* Email */}

//               <div>

//                 <label className="mb-2 block text-sm font-semibold">
//                   Email
//                   <span className="ml-1 text-accent">
//                     *
//                   </span>
//                 </label>

//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) =>
//                     setEmail(e.target.value)
//                   }
//                   placeholder="Enter your email"
//                   required
//                   className="h-13 w-full rounded-xl border border-accent/30 bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
//                 />

//               </div>


//               {/* Password */}

//               <div>

//                 <label className="mb-2 block text-sm font-semibold">
//                   Password
//                   <span className="ml-1 text-accent">
//                     *
//                   </span>
//                 </label>

//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) =>
//                     setPassword(e.target.value)
//                   }
//                   placeholder="Enter your password"
//                   required
//                   className="h-13 w-full rounded-xl border border-accent/30 bg-background/60 px-4 text-foreground outline-none transition-all placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
//                 />

//               </div>


//               {/* Error */}

//               {error && (
//                 <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
//                   {error}
//                 </div>
//               )}


//               {/* Login */}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="flex h-13 w-full items-center justify-center rounded-xl bg-gradient-to-r from-accent to-gradient-end px-8 py-3 font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//               >

//                 {loading ? (
//                   <>
//                     <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//                     Signing in...
//                   </>
//                 ) : (
//                   <>
//                     Login

//                     <svg
//                       className="ml-2 h-5 w-5"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       strokeWidth={2}
//                       stroke="currentColor"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
//                       />
//                     </svg>
//                   </>
//                 )}

//               </button>

//             </form>


//             {/* Register */}

//             <p className="mt-6 text-center text-sm text-text-secondary">

//               Don't have an account?{" "}

//               <a
//                 href="/register"
//                 className="font-semibold text-accent hover:opacity-80"
//               >
//                 Register
//               </a>

//             </p>

//           </div>

//         </div>

//       </div>

//     </main>
//   );
// }

"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",

        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },

        body: JSON.stringify({
          action: "login",
          email: email.trim().toLowerCase(),
          password: password,
        }),
      });

      const result = await response.json();

      console.log("Login response:", result);

      if (!result.success) {
        throw new Error(
          result.message || "Invalid email or password."
        );
      }

      if (!result.user) {
        throw new Error(
          "User data not returned from server."
        );
      }

      // Save logged-in user
      localStorage.setItem(
        "skillTamilNaduUser",
        JSON.stringify(result.user)
      );

      // Go to dashboard
      router.push("/dashboard");

    } catch (error) {
      console.error("Login error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-20">

      {/* Background */}

      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-[15%] top-[15%] h-80 w-80 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="absolute bottom-[10%] right-[15%] h-80 w-80 rounded-full bg-indigo-600/10 blur-[130px]" />

      </div>


      {/* Login Card */}

      <div className="relative z-10 w-full max-w-md">

        <div className="mb-8 text-center">

          <img
            src="/images/logo.jpeg"
            alt="Skill Tamil Nadu"
            className="mx-auto mb-5 h-16 w-16 rounded-xl"
          />

          <h1 className="text-3xl font-extrabold">
            Welcome{" "}
            <span className="gradient-text">
              Back
            </span>
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Login to continue your Skill Tamil Nadu journey.
          </p>

        </div>


        <div className="rounded-3xl border border-border bg-surface/60 p-6 shadow-2xl backdrop-blur-xl sm:p-8">

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}


          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}

            <div>

              <label className="mb-2 block text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="you@example.com"
                className="h-12 w-full rounded-xl border border-border bg-background/50 px-4 text-sm text-foreground outline-none transition focus:border-accent"
              />

            </div>


            {/* Password */}

            <div>

              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Enter your password"
                className="h-12 w-full rounded-xl border border-border bg-background/50 px-4 text-sm text-foreground outline-none transition focus:border-accent"
              />

            </div>


            {/* Submit */}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-accent to-gradient-end text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {loading ? (
                <>
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}

            </button>

          </form>


          {/* Register */}

          <div className="mt-6 border-t border-border pt-6 text-center">

            <p className="text-sm text-text-secondary">
              Don't have an account?
            </p>

            <Link
              href="/register"
              className="mt-2 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Create an account →
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}