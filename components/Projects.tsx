"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import data from "@/data/portfolio.json";

const categoryColors: Record<string, { border: string; dot: string; badge: string }> = {
  "Full Stack": {
    border: "hover:border-indigo-300/60 dark:hover:border-indigo-500/30",
    dot: "bg-indigo-500",
    badge: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  },
  "AI Automation": {
    border: "hover:border-violet-300/60 dark:hover:border-violet-500/30",
    dot: "bg-violet-500",
    badge: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  "Workflow Automation": {
    border: "hover:border-pink-300/60 dark:hover:border-pink-500/30",
    dot: "bg-pink-500",
    badge: "bg-pink-50 dark:bg-pink-500/10 text-pink-600 dark:text-pink-400",
  },
  "Desktop Apps": {
    border: "hover:border-cyan-300/60 dark:hover:border-cyan-500/30",
    dot: "bg-cyan-500",
    badge: "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="py-28 px-5 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">
            Featured Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            Case Studies &amp;{" "}
            <span className="gradient-text">Portfolio Work</span>
          </h2>
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-500 max-w-lg">
            A selection of recent projects showcasing my expertise in full-stack engineering, workflow automations, and business systems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {data.projects.map((proj, i) => {
            const cat = proj.category || "Full Stack";
            const c = categoryColors[cat] || categoryColors["Full Stack"];
            return (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease: "easeOut" as const }}
                className={`group relative flex flex-col bg-gray-50 dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30 ${c.border}`}
              >
                {/* Top accent bar */}
                <div className={`h-0.5 w-full ${c.dot} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="p-6 flex flex-col gap-4 flex-1">
                  {/* Title + links */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${c.badge} mb-2 inline-block`}>
                        {cat}
                      </span>
                      <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {proj.title}
                      </h3>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {proj.demo && (
                        <a href={proj.demo} target="_blank" rel="noreferrer" aria-label="Live demo"
                          className="w-8 h-8 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/8 flex items-center justify-center text-gray-500 hover:text-indigo-600 hover:border-indigo-300 transition-all">
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {proj.github && (
                        <a href={proj.github} target="_blank" rel="noreferrer" aria-label="Source code"
                          className="w-8 h-8 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/8 flex items-center justify-center text-gray-500 hover:text-indigo-600 hover:border-indigo-300 transition-all">
                          <GithubIcon size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Problem / Solution / Business Results / Client Value */}
                  <div className="space-y-3 flex-1">
                    {[
                      { label: "The Problem", text: proj.problem, color: "text-rose-500 dark:text-rose-400", bg: "bg-rose-50 dark:bg-rose-500/8" },
                      { label: "The Solution", text: proj.solution, color: "text-indigo-500 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-500/8" },
                      { label: "Business Results", text: proj.businessResults, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/8" },
                      { label: "Client Value", text: proj.clientValue, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/8" },
                    ].map(({ label, text, color, bg }) => (
                      <div key={label} className={`${bg} rounded-xl px-4 py-3`}>
                        <p className={`text-[10px] font-black uppercase tracking-widest ${color} mb-1`}>{label}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{text}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((t: string) => (
                      <span key={t}
                        className="text-[11px] font-medium bg-white dark:bg-white/5 border border-gray-200 dark:border-white/8 text-gray-500 dark:text-gray-400 px-2.5 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                    {!proj.demo && !proj.github && (
                      <span className="text-[11px] text-gray-300 dark:text-gray-700 italic ml-auto self-center">Private project</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
