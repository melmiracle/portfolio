import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export const metadata = {
  title: "Services | Emil M. Betana",
  description: "Services offered by Emil Betana — Web Development, Python Automation, Database Design, IT Support, and more.",
};

export default function ServicesPage() {
  return (
    <main className="pt-16">
      <Services />
      <Testimonials />
    </main>
  );
}
