import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/features/hero";
import { About } from "@/components/features/about";
import { TechStack } from "@/components/features/tech-stack";
import { Projects } from "@/components/features/projects";
import { Highlights } from "@/components/features/highlights";
import { Contact } from "@/components/features/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Highlights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
