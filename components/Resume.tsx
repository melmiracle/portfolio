"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Briefcase, GraduationCap, Code2 } from "lucide-react";
import Link from "next/link";
import data from "@/data/portfolio.json";

const fade = (i = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.12, ease: "easeOut" as const } },
});

const skillGroups = [
  {
    label: "Programming",
    skills: ["Python", "VB.NET", "JavaScript", "HTML5 / CSS3", "Django"],
  },
  {
    label: "Database",
    skills: ["SQL Server", "MySQL", "Database Schema Design", "Stored Procedures"],
  },
  {
    label: "IT & Tools",
    skills: ["Hardware / Software Troubleshooting", "Network Configuration", "Remote Support", "Git", "Technical Documentation"],
  },
];

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="resume" className="py-28 px-5 bg-gray-50 dark:bg-[#080d17]">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div variants={fade(0)} initial="hidden" animate={inView ? "show" : "hidden"} className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">Resume</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
              My <span className="gradient-text">Journey</span>
            </h2>
            <a
              href="/EMIL RESUME 2026.pdf"
              download
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:scale-[1.02] self-start sm:self-auto"
            >
              <Download size={15} /> Download PDF
            </a>
          </div>
        </motion.div>

        {/* Experience + Education */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Experience */}
          <motion.div variants={fade(1)} initial="hidden" animate={inView ? "show" : "hidden"}>
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/10 dark:bg-indigo-500/10 flex items-center justify-center">
                <Briefcase size={16} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">Work Experience</h3>
            </div>

            <div className="relative pl-5 border-l border-gray-200 dark:border-white/8 space-y-10">
              {data.experience.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  variants={fade(1.5 + i * 0.15)}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  className="relative"
                >
                  <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-600 ring-4 ring-gray-50 dark:ring-[#080d17]" />
                  <span className="inline-block text-xs font-semibold text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-0.5 rounded-full mb-2">
                    {exp.period}
                  </span>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">{exp.role}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-500 font-medium mb-3">{exp.company}</p>
                  <ul className="space-y-1.5">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="text-xs text-gray-600 dark:text-gray-400 flex gap-2 leading-relaxed">
                        <span className="text-indigo-400 mt-0.5 flex-shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education + Certs */}
          <motion.div variants={fade(1.2)} initial="hidden" animate={inView ? "show" : "hidden"} className="space-y-10">
            <div>
              <div className="flex items-center gap-2.5 mb-8">
                <div className="w-8 h-8 rounded-lg bg-violet-600/10 dark:bg-violet-500/10 flex items-center justify-center">
                  <GraduationCap size={16} className="text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">Education</h3>
              </div>

              <div className="relative pl-5 border-l border-gray-200 dark:border-white/8 space-y-8">
                {data.education.map((edu) => (
                  <div key={edu.school} className="relative">
                    <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-violet-500 ring-4 ring-gray-50 dark:ring-[#080d17]" />
                    {edu.period && (
                      <span className="inline-block text-xs font-semibold text-violet-500 bg-violet-50 dark:bg-violet-500/10 px-2.5 py-0.5 rounded-full mb-2">
                        {edu.period}
                      </span>
                    )}
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{edu.degree}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-500 font-medium">{edu.school}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="rounded-2xl border border-dashed border-gray-200 dark:border-white/8 p-6 bg-white dark:bg-white/2">
              <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">🏆 Certifications</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">
                No certifications listed yet.{" "}
                <Link href="/contact" className="text-indigo-500 hover:underline">
                  Get in touch
                </Link>{" "}
                to learn more about qualifications.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Skills */}
        <motion.div variants={fade(2)} initial="hidden" animate={inView ? "show" : "hidden"}>
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center">
              <Code2 size={16} className="text-pink-500" />
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white">Technical Skills</h3>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.label}
                variants={fade(2.2 + i * 0.1)}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                className="bg-white dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl p-5"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-indigo-500 mb-4">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/8 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
