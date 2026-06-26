"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { Mail, Phone, MapPin, Send, ChevronDown, Check } from "lucide-react";
import data from "@/data/portfolio.json";

const inputClass =
  "w-full rounded-xl border border-gray-200 dark:border-white/8 bg-white dark:bg-white/5 px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition";

// Custom dropdown component — avoids browser native white dropdown in dark mode
function Dropdown({
  label, required, options, value, onChange,
}: {
  label: string; required?: boolean; options: string[]; value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  const handleBlur = () => setTimeout(() => setOpen(false), 150);

  return (
    <div className="relative" ref={ref} onBlur={handleBlur}>
      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
          value
            ? "text-gray-900 dark:text-white border-gray-200 dark:border-white/8 bg-white dark:bg-white/5"
            : "text-gray-400 dark:text-gray-600 border-gray-200 dark:border-white/8 bg-white dark:bg-white/5"
        }`}
      >
        <span>{value || `Select ${label.toLowerCase().replace(" *", "")}`}</span>
        <ChevronDown
          size={15}
          className={`flex-shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-1.5 w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 shadow-xl shadow-black/10 dark:shadow-black/40 overflow-hidden"
          >
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onMouseDown={() => { onChange(opt); setOpen(false); }}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left"
                >
                  {opt}
                  {value === opt && <Check size={13} className="text-indigo-500 flex-shrink-0" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const [form, setForm] = useState({
    name: "", email: "", company: "",
    projectType: "", budget: "", timeline: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({ name: "", email: "", company: "", projectType: "", budget: "", timeline: "", message: "" });
    } catch {
      setStatus("idle");
      alert("Something went wrong. Please email me directly at betana.emil@gmail.com");
    }
  };

  return (
    <section id="contact" className="py-28 px-5 bg-white dark:bg-gray-950">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-500 text-sm max-w-md">
            Available for freelance projects, full-time roles, and consulting. I typically reply within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-10">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-4"
          >
            {[
              { icon: <Mail size={16} />, label: "Email", value: data.email, href: `mailto:${data.email}` },
              { icon: <Phone size={16} />, label: "Phone", value: data.phone, href: `tel:${data.phone}` },
              { icon: <MapPin size={16} />, label: "Location", value: data.location },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-white/3 border border-gray-100 dark:border-white/6">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-600">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-gray-800 dark:text-gray-200 hover:text-indigo-500 transition-colors font-medium">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-2 pt-1">
              <a href={data.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 dark:bg-white/5 border border-transparent dark:border-white/8 text-white dark:text-gray-300 text-sm font-medium hover:bg-gray-700 transition-all">
                <GithubIcon size={15} /> GitHub
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-all">
                <LinkedinIcon size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="bg-gray-50 dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl p-7 space-y-4"
          >
            {/* Name + Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                  Name <span className="text-rose-500">*</span>
                </label>
                <input required type="text" value={form.name} onChange={set("name")}
                  placeholder="John Doe" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                  Email <span className="text-rose-500">*</span>
                </label>
                <input required type="email" value={form.email} onChange={set("email")}
                  placeholder="john@example.com" className={inputClass} />
              </div>
            </div>

            {/* Company + Project Type */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                  Company <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <input type="text" value={form.company} onChange={set("company")}
                  placeholder="Acme Corp" className={inputClass} />
              </div>
              <Dropdown
                label="Project Type"
                required
                options={["Web Development", "Python Automation", "Database Design", "IT Support", "Data Analysis", "Other"]}
                value={form.projectType}
                onChange={(v) => setForm((p) => ({ ...p, projectType: v }))}
              />
            </div>

            {/* Budget + Timeline */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Dropdown
                label="Budget Range"
                required
                options={["<₱10k", "₱10k – ₱30k", "₱30k – ₱60k", "₱60k – ₱100k", "₱100k+", "Open to discuss"]}
                value={form.budget}
                onChange={(v) => setForm((p) => ({ ...p, budget: v }))}
              />
              <Dropdown
                label="Timeline"
                required
                options={["Urgent (< 2 weeks)", "1 Month", "1 – 3 Months", "3 – 6 Months", "Flexible"]}
                value={form.timeline}
                onChange={(v) => setForm((p) => ({ ...p, timeline: v }))}
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">
                Project Details <span className="text-rose-500">*</span>
              </label>
              <textarea required rows={5} value={form.message} onChange={set("message")}
                placeholder="Tell me about your project goals, timeline, and budget..."
                className={`${inputClass} resize-none`} />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status !== "idle"}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-500/20"
            >
              <Send size={15} />
              {status === "idle" && "Send Message"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "✓ Message Sent!"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
