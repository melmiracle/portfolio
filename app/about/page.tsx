import About from "@/components/About";
import Projects from "@/components/Projects";
import WhyMe from "@/components/WhyMe";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";

export const metadata = {
  title: "About | Emil M. Betana",
  description: "About Emil Betana — software developer, projects, and services.",
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      <About />
      <Projects />
      <WhyMe />
      <Services />
      <Testimonials />
      <Blog />
    </main>
  );
}
