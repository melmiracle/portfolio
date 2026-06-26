"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import data from "@/data/portfolio.json";

const categories = ["Programming", "Database", "IT", "Tools"];

const sectionFade = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const grouped = categories.map((cat) => ({
    cat,
    skills: data.skills.filter((s) => s.category === cat),
  }));

  return (
    <section id="about" className="py-28 px-5 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Label + heading */}
        <motion.div
          variants={sectionFade}
          custom={0}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">About</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            Passionate about building <br className="hidden sm:block" />
            <span className="gradient-text">things that work.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
          {/* Left — Bio card */}
          <motion.div
            variants={sectionFade}
            custom={1}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center text-white text-2xl font-black mb-6 shadow-xl shadow-indigo-500/20">
              EB
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Emil M. Betana</h3>
            <p className="text-sm font-medium text-indigo-500 mb-5">Software Developer & Automation Specialist</p>

            <p className="text-gray-600 dark:text-gray-400 text-sm leading-loose mb-7">
              {data.summary}
            </p>

            {/* Contact list */}
            <div className="space-y-3 mb-7">
              {[
                { icon: <MapPin size={15} />, value: data.location },
                { icon: <Mail size={15} />, value: data.email, href: `mailto:${data.email}` },
                { icon: <Phone size={15} />, value: data.phone, href: `tel:${data.phone}` },
              ].map((item) => (
                <div key={item.value} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <span className="text-indigo-500 flex-shrink-0">{item.icon}</span>
                  {item.href ? (
                    <a href={item.href} className="hover:text-indigo-500 transition-colors">{item.value}</a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Social buttons */}
            <div className="flex gap-2">
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-white/5 border border-transparent dark:border-white/10 text-white dark:text-gray-300 text-sm font-medium hover:bg-gray-700 dark:hover:bg-white/10 transition-all"
              >
                <GithubIcon size={15} /> GitHub
              </a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition-all"
              >
                <LinkedinIcon size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right — Skills */}
          <motion.div
            variants={sectionFade}
            custom={2}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            className="space-y-7"
          >
            {grouped.map(({ cat, skills }) => (
              <div key={cat}>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-500 mb-3">{cat}</p>
                <div className="space-y-3">
                  {skills.map((skill, i) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                        <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 tabular-nums">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, #6366f1, #a855f7)`,
                          }}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 0.9, delay: 0.3 + i * 0.06, ease: "easeOut" as const }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
