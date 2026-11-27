// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// type User = {
//   name: string;
//   email: string;
//   phone: string;
//   college: string;
//   degree: string;
//   graduationYear: string;
// };

// export default function Dashboard() {
//   const router = useRouter();

//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const storedUser = localStorage.getItem(
//       "skillTamilNaduUser"
//     );

//     if (!storedUser) {
//       router.replace("/login");
//       return;
//     }

//     try {
//       const parsedUser = JSON.parse(storedUser);
//       setUser(parsedUser);
//     } catch (error) {
//       console.error("Invalid user data:", error);

//       localStorage.removeItem(
//         "skillTamilNaduUser"
//       );

//       router.replace("/login");
//     } finally {
//       setLoading(false);
//     }
//   }, [router]);

//   const handleLogout = () => {
//     localStorage.removeItem(
//       "skillTamilNaduUser"
//     );

//     router.push("/login");
//   };

//   if (loading) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-background">
//         <div className="text-center">
//           <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />

//           <p className="text-sm text-text-secondary">
//             Loading dashboard...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!user) {
//     return null;
//   }

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-background pt-16">

//       {/* =====================================================
//           BACKGROUND GLOW
//       ====================================================== */}

//       <div className="pointer-events-none absolute inset-0 overflow-hidden">

//         <div className="absolute left-[10%] top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

//         <div className="absolute right-[10%] top-[40%] h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />

//         <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[140px]" />

//       </div>


//       {/* =====================================================
//           DASHBOARD CONTENT
//       ====================================================== */}

//       <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">

//         {/* =================================================
//             TOP HEADER
//         ================================================== */}

//         <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

//           <div>

//             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">

//               <span className="h-2 w-2 rounded-full bg-green-400" />

//               Student Dashboard

//             </div>

//             <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">

//               Welcome,{" "}

//               <span className="gradient-text">
//                 {user.name}
//               </span>

//               👋

//             </h1>

//             <p className="mt-2 text-text-secondary">

//               Your career journey starts here.

//             </p>

//           </div>


//           {/* Logout */}

//           <button
//             onClick={handleLogout}
//             className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface/50 px-5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
//           >

//             <svg
//               className="mr-2 h-4 w-4"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={2}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3-3H9m0 0l3-3m-3 3l3 3"
//               />
//             </svg>

//             Logout

//           </button>

//         </div>


//         {/* =================================================
//             PROFILE CARD
//         ================================================== */}

//         <section className="mb-8 overflow-hidden rounded-3xl border border-border bg-surface/50 backdrop-blur-xl">

//           {/* Profile Header */}

//           <div className="border-b border-border p-6 sm:p-8">

//             <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

//               {/* Avatar */}

//               <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-gradient-end text-3xl font-bold text-white shadow-lg shadow-accent/20">

//                 {user.name
//                   .charAt(0)
//                   .toUpperCase()}

//               </div>


//               <div>

//                 <p className="mb-1 text-sm text-text-secondary">
//                   Welcome back
//                 </p>

//                 <h2 className="text-2xl font-bold">
//                   {user.name}
//                 </h2>

//                 <p className="mt-1 text-sm text-text-secondary">
//                   {user.email}
//                 </p>

//               </div>

//             </div>

//           </div>


//           {/* Profile Details */}

//           <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">

//             <ProfileItem
//               icon="phone"
//               title="Phone Number"
//               value={user.phone}
//             />

//             <ProfileItem
//               icon="college"
//               title="College"
//               value={user.college}
//             />

//             <ProfileItem
//               icon="degree"
//               title="Degree"
//               value={user.degree}
//             />

//             <ProfileItem
//               icon="calendar"
//               title="Graduation Year"
//               value={user.graduationYear}
//             />

//             <ProfileItem
//               icon="email"
//               title="Email"
//               value={user.email}
//             />

//             <ProfileItem
//               icon="student"
//               title="Student Status"
//               value="Active Student"
//             />

//           </div>

//         </section>


//         {/* =================================================
//             QUICK ACTIONS
//         ================================================== */}

//         <div className="mb-6">

//           <h2 className="text-xl font-bold">
//             Quick Access
//           </h2>

//           <p className="mt-1 text-sm text-text-secondary">
//             Explore everything Skill Tamil Nadu has to offer.
//           </p>

//         </div>


//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

//           {/* Courses */}

//           <DashboardCard
//             icon="courses"
//             title="Explore Courses"
//             description="Discover IT and Non-IT courses that match your career goals."
//             href="/#courses"
//             label="View Courses"
//           />


//           {/* Career */}

//           <DashboardCard
//             icon="career"
//             title="Career Guidance"
//             description="Find the right career path and develop industry-ready skills."
//             href="/#features"
//             label="Explore Guidance"
//           />


//           {/* Reels */}

//           <DashboardCard
//             icon="reels"
//             title="Latest Reels"
//             description="Watch our latest workshops, events and student activities."
//             href="/#reels"
//             label="Watch Reels"
//           />

//         </div>


//         {/* =================================================
//             CAREER MESSAGE
//         ================================================== */}

//         <section className="mt-8 rounded-3xl border border-accent/20 bg-gradient-to-r from-accent/10 via-purple-500/5 to-indigo-500/10 p-6 sm:p-8">

//           <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

//             <div>

//               <div className="mb-3 flex items-center gap-2">

//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-gradient-end text-white">

//                   <svg
//                     className="h-5 w-5"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     strokeWidth={1.5}
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
//                     />
//                   </svg>

//                 </div>

//                 <span className="font-semibold">
//                   Build Your Future
//                 </span>

//               </div>

//               <h2 className="text-2xl font-bold">

//                 Skills for Success,
//                 <span className="gradient-text">
//                   {" "}Careers for Life.
//                 </span>

//               </h2>

//               <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">

//                 Continue learning, explore new opportunities
//                 and build the skills you need for your dream career.

//               </p>

//             </div>


//             <Link
//               href="/#courses"
//               className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-accent to-gradient-end px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-opacity hover:opacity-90"
//             >

//               Start Learning

//               <svg
//                 className="ml-2 h-4 w-4"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 strokeWidth={2}
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
//                 />
//               </svg>

//             </Link>

//           </div>

//         </section>


//         {/* Footer */}

//         <div className="mt-10 border-t border-border pt-6 text-center">

//           <p className="text-sm text-text-secondary">

//             © {new Date().getFullYear()}{" "}

//             <span className="font-medium text-foreground">
//               Skill Tamil Nadu
//             </span>

//             . Skills for Success, Careers for Life.

//           </p>

//         </div>

//       </div>

//     </main>
//   );
// }


// /* =========================================================
//    PROFILE ITEM
// ========================================================= */

// function ProfileItem({
//   icon,
//   title,
//   value,
// }: {
//   icon: string;
//   title: string;
//   value: string;
// }) {

//   return (

//     <div className="bg-surface/60 p-5">

//       <div className="flex items-start gap-3">

//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">

//           {icon === "phone" && (
//             <svg
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.45-.112-.912.057-1.163.424l-.97 1.293c-.35.465-.986.63-1.497.398a12.035 12.035 0 01-6.706-6.706c-.233-.511-.067-1.147.398-1.497l1.293-.97c.366-.251.536-.713.424-1.163L7.198 3.802A1.125 1.125 0 006.107 2.95H4.5A2.25 2.25 0 002.25 5.2v1.55z"
//               />
//             </svg>
//           )}

//           {icon === "college" && (
//             <svg
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M3.75 21h16.5M4.5 18.75V10.5m15 8.25V10.5M7.5 21V10.5m4.5 10.5V10.5m4.5 10.5V10.5M3 7.5l9-4.5 9 4.5M5.25 7.5h13.5"
//               />
//             </svg>
//           )}

//           {icon === "degree" && (
//             <svg
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M4.26 10.147L12 6l7.74 4.147M4.26 10.147v5.706L12 20l7.74-4.147v-5.706M4.26 10.147L12 14.25l7.74-4.103M12 6v8.25"
//               />
//             </svg>
//           )}

//           {icon === "calendar" && (
//             <svg
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6.75 3v2.25M17.25 3v2.25M3 8.25h18M4.5 5.25h15A1.5 1.5 0 0121 6.75v12A1.5 1.5 0 0119.5 20.25h-15A1.5 1.5 0 013 18.75v-12a1.5 1.5 0 011.5-1.5z"
//               />
//             </svg>
//           )}

//           {icon === "email" && (
//             <svg
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615A2.25 2.25 0 012.25 6.993V6.75"
//               />
//             </svg>
//           )}

//           {icon === "student" && (
//             <svg
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.789-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z"
//               />
//             </svg>
//           )}

//         </div>


//         <div className="min-w-0">

//           <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">
//             {title}
//           </p>

//           <p className="mt-1 truncate text-sm font-semibold text-foreground">
//             {value}
//           </p>

//         </div>

//       </div>

//     </div>
//   );
// }


// /* =========================================================
//    DASHBOARD CARD
// ========================================================= */

// function DashboardCard({
//   icon,
//   title,
//   description,
//   href,
//   label,
// }: {
//   icon: string;
//   title: string;
//   description: string;
//   href: string;
//   label: string;
// }) {

//   return (

//     <Link
//       href={href}
//       className="group rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
//     >

//       <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-gradient-end text-white shadow-lg">

//         {icon === "courses" && (
//           <svg
//             className="h-6 w-6"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth={1.5}
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
//             />
//           </svg>
//         )}

//         {icon === "career" && (
//           <svg
//             className="h-6 w-6"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth={1.5}
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
//             />
//           </svg>
//         )}

//         {icon === "reels" && (
//           <svg
//             className="h-6 w-6"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth={1.5}
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M7.5 3h9A4.5 4.5 0 0121 7.5v9a4.5 4.5 0 01-4.5 4.5h-9A4.5 4.5 0 013 16.5v-9A4.5 4.5 0 017.5 3z"
//             />

//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M10 8.5l5 3.5-5 3.5v-7z"
//             />
//           </svg>
//         )}

//       </div>


//       <h3 className="mb-2 text-lg font-semibold transition-colors group-hover:text-accent">
//         {title}
//       </h3>


//       <p className="mb-5 text-sm leading-6 text-text-secondary">
//         {description}
//       </p>


//       <div className="flex items-center text-sm font-semibold text-accent">

//         {label}

//         <svg
//           className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
//           fill="none"
//           viewBox="0 0 24 24"
//           strokeWidth={2}
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
//           />
//         </svg>

//       </div>

//     </Link>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { generateCertificate } from "@/lib/certificate";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrujG8NmMvKklMuJQjhxN0zd8VbwjAo4i_CL2Zh9yY2zu6qRoFp7Sa-grjRsj6us4LQA/exec";

type Question = {
  id: number;
  question: string;
  options: string[];
};

type Test = {
  id: string;
  name: string;
  questions: Question[];
};

type Result = {
  testId: string;
  testName: string;
  score: number;
  total: number;
  submittedAt: string;
};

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

  const [tests, setTests] = useState<Test[]>([]);

  const [results, setResults] = useState<Result[]>([]);

  const [loading, setLoading] = useState(true);

  const [selectedTest, setSelectedTest] =
    useState<Test | null>(null);

  const [answers, setAnswers] =
    useState<Record<number, string>>({});

  const [submitting, setSubmitting] =
    useState(false);

  const [result, setResult] =
    useState<Result | null>(null);

  const [downloadingCertificate, setDownloadingCertificate] =
    useState(false);


  /* =====================================================
     LOAD DASHBOARD
  ===================================================== */

  useEffect(() => {

    const storedUser =
      localStorage.getItem("skillTamilNaduUser");

    if (!storedUser) {

      router.push("/login");

      return;

    }


    try {

      const parsedUser =
        JSON.parse(storedUser);

      setUser(parsedUser);

      loadDashboard(parsedUser.email);

    } catch {

      localStorage.removeItem(
        "skillTamilNaduUser"
      );

      router.push("/login");

    }

  }, [router]);


  /* =====================================================
     LOAD TESTS + RESULTS
  ===================================================== */

  async function loadDashboard(
    email: string
  ) {

    try {

      const [testsResponse, resultsResponse] =
        await Promise.all([

          fetch(
            `${GOOGLE_SCRIPT_URL}?action=tests`
          ),

          fetch(
            `${GOOGLE_SCRIPT_URL}?action=results&email=${encodeURIComponent(email)}`
          )

        ]);


      const testsData =
        await testsResponse.json();

      const resultsData =
        await resultsResponse.json();

      console.log("Tests fetched:", testsData);
      console.log("Results fetched:", resultsData);

      if (testsData.success) {

        setTests(
          testsData.tests || []
        );

      }


      if (resultsData.success) {

        setResults(
          resultsData.results || []
        );

      }

    } catch (error) {

      console.error(
        "Dashboard loading error:",
        error
      );

    } finally {

      setLoading(false);

    }

  }


  /* =====================================================
     START TEST
  ===================================================== */

  function startTest(test: Test) {

    setSelectedTest(test);

    setAnswers({});

    setResult(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }


  /* =====================================================
     SELECT ANSWER
  ===================================================== */

  function selectAnswer(
    questionId: number,
    answer: string
  ) {

    setAnswers((previous) => ({

      ...previous,

      [questionId]: answer

    }));

  }


  /* =====================================================
     SUBMIT TEST
  ===================================================== */

  async function submitTest() {

    if (!user || !selectedTest) {
      return;
    }


    const unanswered =
      selectedTest.questions.filter(
        (question) =>
          !answers[question.id]
      );


    if (unanswered.length > 0) {

      alert(
        `Please answer all ${selectedTest.questions.length} questions before submitting.`
      );

      return;

    }


    const confirmed =
      window.confirm(
        "Are you sure you want to submit the test?"
      );


    if (!confirmed) {
      return;
    }


    setSubmitting(true);


    try {

      const response =
        await fetch(
          GOOGLE_SCRIPT_URL,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "text/plain;charset=utf-8"
            },

            body: JSON.stringify({

              action: "submitTest",

              email:
                user.email,

              testId:
                selectedTest.id,

              answers:
                answers

            })

          }
        );


      const data =
        await response.json();


      if (!data.success) {

        alert(
          data.message ||
          "Failed to submit test."
        );

        return;

      }


      const testResult: Result = {

        testId:
          data.result.testId,

        testName:
          data.result.testName,

        score:
          data.result.score,

        total:
          data.result.total,

        submittedAt:
          new Date().toISOString()

      };


      setResult(testResult);


      setResults((previous) => [

        testResult,

        ...previous

      ]);


      setSelectedTest(null);

      setAnswers({});


      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });


    } catch (error) {

      console.error(
        "Submit error:",
        error
      );

      alert(
        "Something went wrong while submitting the test."
      );

    } finally {

      setSubmitting(false);

    }

  }


  /* =====================================================
     LOGOUT
  ===================================================== */

  function logout() {

    localStorage.removeItem(
      "skillTamilNaduUser"
    );

    router.push("/login");

  }


  /* =====================================================
     DOWNLOAD CERTIFICATE
  ===================================================== */

  async function downloadCertificate() {

    if (!user) return;

    setDownloadingCertificate(true);

    try {

      await generateCertificate(user.name);

    } catch (error) {

      console.error("Certificate generation error:", error);

      alert("Failed to generate certificate. Please try again.");

    } finally {

      setDownloadingCertificate(false);

    }

  }


  /* =====================================================
     CHECK IF ALL TESTS COMPLETED
  ===================================================== */

  const completedTestIds = new Set(results.map(r => r.testId));
  const allTestsCompleted = tests.length > 0 && tests.every(test => completedTestIds.has(test.id));


  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {

    return (

      <main className="flex min-h-screen items-center justify-center bg-background">

        <div className="text-center">

          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent" />

          <p className="text-text-secondary">
            Loading dashboard...
          </p>

        </div>

      </main>

    );

  }


  /* =====================================================
     TEST PAGE
  ===================================================== */

  if (selectedTest) {

    return (

      <main className="min-h-screen bg-background px-6 py-24">

        <div className="mx-auto max-w-4xl">

          <button
            onClick={() => {
              setSelectedTest(null);
              setAnswers({});
            }}
            className="mb-8 text-sm text-text-secondary transition hover:text-foreground"
          >
            ← Back to Dashboard
          </button>


          <div className="mb-10">

            <div className="mb-3 inline-flex rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary">
              Assessment
            </div>

            <h1 className="text-3xl font-bold sm:text-4xl">

              {selectedTest.name}

            </h1>

            <p className="mt-2 text-text-secondary">

              {selectedTest.questions.length} questions

            </p>

          </div>


          <div className="space-y-6">

            {selectedTest.questions.map(
              (question, index) => (

                <div
                  key={question.id}
                  className="rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm"
                >

                  <div className="mb-5">

                    <span className="text-sm font-medium text-accent">
                      Question {index + 1}
                    </span>

                    <h2 className="mt-2 text-lg font-semibold">
                      {question.question}
                    </h2>

                  </div>


                  <div className="grid gap-3">

                    {question.options.map(
                      (option, optionIndex) => {

                        const letter =
                          String.fromCharCode(
                            65 + optionIndex
                          );

                        const selected =
                          answers[question.id] ===
                          letter;


                        return (

                          <button
                            key={letter}
                            type="button"
                            onClick={() =>
                              selectAnswer(
                                question.id,
                                letter
                              )
                            }
                            className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                              selected
                                ? "border-accent bg-accent/10"
                                : "border-border bg-background/40 hover:border-accent/50 hover:bg-surface-light"
                            }`}
                          >

                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-semibold ${
                                selected
                                  ? "bg-accent text-white"
                                  : "bg-surface-light text-text-secondary"
                              }`}
                            >
                              {letter}
                            </span>

                            <span className="text-sm">
                              {option}
                            </span>

                          </button>

                        );

                      }
                    )}

                  </div>

                </div>

              )
            )}

          </div>


          <div className="mt-10 flex justify-end">

            <button
              onClick={submitTest}
              disabled={submitting}
              className="rounded-xl bg-gradient-to-r from-accent to-gradient-end px-8 py-3 font-semibold text-white shadow-lg shadow-accent/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {submitting
                ? "Submitting..."
                : "Submit Test"}

            </button>

          </div>

        </div>

      </main>

    );

  }


  /* =====================================================
     DASHBOARD
  ===================================================== */

  return (

    <main className="min-h-screen bg-background">

      {/* Background */}

      <div className="pointer-events-none fixed inset-0">

        <div className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-indigo-600/10 blur-[140px]" />

      </div>


      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">


        {/* HEADER */}

        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>

            <p className="mb-2 text-sm font-medium text-accent">
              Skill Tamil Nadu
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">

              Welcome,{" "}

              <span className="gradient-text">
                {user?.name}
              </span>

            </h1>

            <p className="mt-2 text-text-secondary">
              Test your skills and track your progress.
            </p>

          </div>


          <div className="flex items-center gap-3">

            {allTestsCompleted && (
              <button
                onClick={downloadCertificate}
                disabled={downloadingCertificate}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-gradient-end px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {downloadingCertificate ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Generating...
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
                      />
                    </svg>
                    Download Certificate
                  </>
                )}
              </button>
            )}

            <button
              onClick={logout}
              className="rounded-xl border border-border px-5 py-2.5 text-sm font-medium transition hover:bg-surface-light"
            >
              Logout
            </button>

          </div>

        </div>


        {/* RESULT AFTER SUBMISSION */}

        {result && (

          <div className="mb-10 rounded-2xl border border-accent/30 bg-accent/10 p-8">

            <p className="text-sm font-medium text-accent">
              Test Completed
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              {result.testName}
            </h2>

            <div className="mt-6 flex items-center gap-8">

              <div>

                <p className="text-4xl font-bold gradient-text">
                  {result.score}/{result.total}
                </p>

                <p className="mt-1 text-sm text-text-secondary">
                  Your Score
                </p>

              </div>


              <div>

                <p className="text-2xl font-bold">

                  {Math.round(
                    (result.score /
                      result.total) *
                      100
                  )}
                  %

                </p>

                <p className="text-sm text-text-secondary">
                  Percentage
                </p>

              </div>

            </div>

          </div>

        )}


        {/* TESTS */}

        <section>

          <div className="mb-6">

            <h2 className="text-2xl font-bold">
              Available Tests
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Choose a test and evaluate your knowledge.
            </p>

          </div>


          {tests.length === 0 ? (

            <div className="rounded-2xl border border-border bg-surface/50 p-10 text-center">

              <p className="text-text-secondary">
                No tests are available right now.
              </p>

            </div>

          ) : (

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {tests.map((test) => {

                const previousResult =
                  results.find(
                    (r) =>
                      r.testId === test.id
                  );


                return (

                  <div
                    key={test.id}
                    className="group rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40"
                  >

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white">

                      <svg
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >

                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />

                      </svg>

                    </div>


                    <h3 className="text-xl font-semibold">
                      {test.name}
                    </h3>


                    <p className="mt-2 text-sm text-text-secondary">
                      {test.questions.length} questions
                    </p>


                    {previousResult && (

                      <div className="mt-4 rounded-xl bg-background/60 p-3">

                        <div className="flex items-center justify-between">

                          <span className="text-sm text-text-secondary">
                            Previous Score
                          </span>

                          <span className="font-bold text-accent">

                            {previousResult.score}/
                            {previousResult.total}

                          </span>

                        </div>

                      </div>

                    )}


                    <button
                      onClick={() =>
                        startTest(test)
                      }
                      className="mt-6 w-full rounded-xl bg-gradient-to-r from-accent to-gradient-end px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                    >

                      {previousResult
                        ? "Retake Test"
                        : "Start Test"}

                    </button>

                  </div>

                );

              })}

            </div>

          )}

        </section>


        {/* RESULTS */}

        <section className="mt-16">

          <div className="mb-6">

            <h2 className="text-2xl font-bold">
              My Results
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Track your performance across completed tests.
            </p>

          </div>


          {results.length === 0 ? (

            <div className="rounded-2xl border border-border bg-surface/50 p-10 text-center">

              <p className="text-text-secondary">
                You haven't completed any tests yet.
              </p>

            </div>

          ) : (

            <div className="overflow-hidden rounded-2xl border border-border bg-surface/50">

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="border-b border-border bg-surface-light">

                    <tr>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Test
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Score
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Percentage
                      </th>

                      <th className="px-6 py-4 text-sm font-semibold">
                        Status
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {results.map(
                      (item, index) => {

                        const percentage =
                          Math.round(
                            (item.score /
                              item.total) *
                              100
                          );


                        return (

                          <tr
                            key={`${item.testId}-${index}`}
                            className="border-b border-border last:border-0"
                          >

                            <td className="px-6 py-5">

                              <div className="font-medium">
                                {item.testName}
                              </div>

                              <div className="mt-1 text-xs text-text-secondary">
                                {item.testId}
                              </div>

                            </td>


                            <td className="px-6 py-5 font-semibold">

                              {item.score}/
                              {item.total}

                            </td>


                            <td className="px-6 py-5">

                              {percentage}%

                            </td>


                            <td className="px-6 py-5">

                              <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                  percentage >= 50
                                    ? "bg-green-500/10 text-green-400"
                                    : "bg-red-500/10 text-red-400"
                                }`}
                              >

                                {percentage >= 50
                                  ? "Passed"
                                  : "Needs Improvement"}

                              </span>

                            </td>

                          </tr>

                        );

                      }
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

        </section>

      </div>

    </main>

  );

}