// const features = [
//   {
//     icon: (
//       <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
//       </svg>
//     ),
//     title: "IT Courses",
//     description:
//       "Full-stack development, data science, cloud computing, cybersecurity, and more. Stay ahead in the tech world with industry-relevant skills.",
//     gradient: "from-violet-500 to-purple-600",
//   },
//   {
//     icon: (
//       <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
//       </svg>
//     ),
//     title: "Non-IT Courses",
//     description:
//       "Business management, digital marketing, graphic design, hospitality, and healthcare. Build a thriving career beyond technology.",
//     gradient: "from-blue-500 to-indigo-600",
//   },
//   {
//     icon: (
//       <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
//       </svg>
//     ),
//     title: "Career Guidance",
//     description:
//       "Personalized career roadmaps, aptitude assessments, and mentorship from industry experts. Find the path that fits you best.",
//     gradient: "from-amber-500 to-orange-600",
//   },
//   {
//     icon: (
//       <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.789-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
//       </svg>
//     ),
//     title: "Community",
//     description:
//       "Join a thriving community of learners and professionals. Network, collaborate, and grow together with peer support.",
//     gradient: "from-emerald-500 to-teal-600",
//   },
// ];

// export default function Features() {
//   return (
//     <section id="features" className="relative py-24">
//       <div className="mx-auto max-w-7xl px-6">
//         <div className="mb-16 text-center">
//           <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
//             Why Choose <span className="gradient-text">Skill Tamil Nadu</span>?
//           </h2>
//           <p className="mx-auto max-w-2xl text-text-secondary">
//             SKILL TAMILNADU - Skills for Success, Careers for Life. About SKILL Tamilnadu is a professional training organization dedicated to bridging the gap between academic learning and industry expectations. Focused on providing industrial awareness to arts, science, and engineering students, we have empowered over 15000 students across Tamil Nadu with valuable insights into emerging industry trends. With a strong emphasis on outcome-based training, SKILL Tamil Nadu ensures every participant is equipped with the skills and knowledge to excel in the competitive professional world. We are a company with proven skills in helping students get aligned and placed in their core skill areas.
//           </p>
//         </div>

//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {features.map((feature) => (
//             <div
//               key={feature.title}
//               className="card-hover group rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm"
//             >
//               <div
//                 className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg`}
//               >
//                 {feature.icon}
//               </div>
//               <h3 className="mb-2 text-lg font-semibold text-foreground">
//                 {feature.title}
//               </h3>
//               <p className="text-sm leading-6 text-text-secondary">
//                 {feature.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


const features = [
  {
    icon: (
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
          d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z"
        />
      </svg>
    ),
    title: "Industry-Aligned Skills",
    description:
      "Learn the skills companies actually look for. Our training focuses on current industry trends, technologies, tools, and real-world expectations.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: (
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
    ),
    title: "Outcome-Based Training",
    description:
      "Go beyond theory with practical, outcome-focused learning designed to build confidence, competence, and job-ready skills.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: (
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
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
        />
      </svg>
    ),
    title: "Career Alignment",
    description:
      "Discover the career path that matches your interests, strengths, and goals through expert guidance and personalized career roadmaps.",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: (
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
          d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.789-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
        />
      </svg>
    ),
    title: "Student & Industry Network",
    description:
      "Connect with learners, mentors, professionals, and industry opportunities to build relationships that support long-term career growth.",
    gradient: "from-emerald-500 to-teal-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-text-secondary backdrop-blur-sm">
            Why Skill Tamil Nadu?
          </div>

          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Skills That Build{" "}
            <span className="gradient-text">Successful Careers</span>
          </h2>

          <p className="mx-auto max-w-3xl text-base leading-7 text-text-secondary sm:text-lg">
            SKILL Tamil Nadu is dedicated to bridging the gap between academic
            learning and industry expectations. We help students from arts,
            science, and engineering backgrounds understand industry trends,
            develop relevant skills, and identify career opportunities that
            match their potential.
          </p>
        </div>

        {/* Main Highlight */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-border bg-surface/40 p-8 backdrop-blur-sm sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">

            <div>
              <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-accent">
                Skills for Success • Careers for Life
              </span>

              <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
                From Classroom Learning to{" "}
                <span className="gradient-text">
                  Industry Readiness
                </span>
              </h3>

              <p className="mb-6 leading-7 text-text-secondary">
                We focus on providing students with practical industrial
                awareness and career-focused training. Our approach helps
                learners understand what the industry expects and prepares
                them to confidently move towards their chosen career path.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    15K+
                  </div>
                  <div className="text-sm text-text-secondary">
                    Students Empowered
                  </div>
                </div>

                <div>
                  <div className="text-2xl font-bold text-foreground">
                    50+
                  </div>
                  <div className="text-sm text-text-secondary">
                    Skill Programs
                  </div>
                </div>

                <div>
                  <div className="text-2xl font-bold text-foreground">
                    TN
                  </div>
                  <div className="text-sm text-text-secondary">
                    Across Tamil Nadu
                  </div>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative hidden h-64 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-violet-500/20 via-indigo-500/10 to-transparent lg:block">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-40 w-40 rounded-full border border-violet-400/30">
                  <div className="absolute inset-5 rounded-full border border-indigo-400/30" />
                  <div className="absolute inset-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 opacity-80 blur-sm" />

                  <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-xl">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m-6-6h12"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-hover group rounded-2xl border border-border bg-surface/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
              >
                {feature.icon}
              </div>

              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>

              <p className="text-sm leading-6 text-text-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}