import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import Certifications from "@/components/sections/certifications";
import Education from "@/components/sections/education";
import Contact from "@/components/sections/contact";
import AnimatedBackground from "@/components/animated-background";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen">
      <AnimatedBackground />
      <Header />
      <main className="flex-1 z-10">
        <Hero />
        <Projects />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
