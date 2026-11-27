import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Courses from "@/components/courses";
import Stats from "@/components/stats";
import CTA from "@/components/cta";
import Footer from "@/components/footer";
import StudentProcess from "@/components/students";
import Achievements from "@/components/achevements";
import Reels from "@/components/reels";
import Contact from "@/components/contact";
import PosterPopup from "@/components/poster-popup";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PosterPopup />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Reels/>
        <Courses />
        <StudentProcess />
        <Achievements />
        <Stats />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
