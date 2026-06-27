import Projects from "@/components/Projects";
import WhyMe from "@/components/WhyMe";

export const metadata = {
  title: "Projects | Emil M. Betana",
  description: "Portfolio of projects built by Emil Betana — real problems solved with measurable outcomes.",
};

export default function ProjectsPage() {
  return (
    <main className="pt-16">
      <Projects />
      <WhyMe />
    </main>
  );
}
