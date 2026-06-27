"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import data from "@/data/portfolio.json";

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

  return (
    <section id="about" className="py-24 px-5 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          variants={sectionFade}
          custom={0}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2"></p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            Passionate about building{" "}
            <span className="gradient-text">things that work.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={sectionFade}
          custom={1}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="flex flex-col sm:flex-row gap-8 items-start"
        >
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-indigo-500/20 flex-shrink-0">
            EB
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Emil M. Betana</h3>
            <p className="text-sm font-medium text-indigo-500 mb-4">Software Developer &amp; AI Automation Specialist</p>

            <p className="text-gray-600 dark:text-gray-400 text-sm leading-loose mb-6">
              {data.summary}
            </p>

            {/* Contact list */}
            <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
              {[
                { icon: <MapPin size={14} />, value: data.location },
                { icon: <Mail size={14} />, value: data.email, href: `mailto:${data.email}` },
                { icon: <Phone size={14} />, value: data.phone, href: `tel:${data.phone}` },
              ].map((item) => (
                <div key={item.value} className="flex items-center gap-1.5">
                  <span className="text-indigo-500">{item.icon}</span>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
