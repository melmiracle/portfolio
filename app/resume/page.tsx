import Resume from "@/components/Resume";

export const metadata = {
  title: "Resume | Emil M. Betana",
  description: "Work experience, education, and certifications of Emil M. Betana.",
};

export default function ResumePage() {
  return (
    <main className="pt-16">
      <Resume />
    </main>
  );
}
