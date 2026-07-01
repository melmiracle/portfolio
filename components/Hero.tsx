"use client";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import data from "@/data/portfolio.json";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 pt-16 overflow-hidden bg-gray-50 dark:bg-gray-950"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-indigo-500/10 dark:bg-indigo-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-violet-500/8 dark:bg-violet-500/6 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Status badge */}
        <motion.div {...fade(0.1)} className="mb-6">
          <span className="inline-flex items-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 text-xs font-medium px-4 py-1.5 rounded-full shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Available for new opportunities
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          {...fade(0.2)}
          className="text-5xl sm:text-7xl font-black tracking-tight text-gray-900 dark:text-white leading-[1.05]"
        >
          Emil Betana.
        </motion.h1>
        <motion.p
          {...fade(0.25)}
          className="text-xl sm:text-2xl font-bold text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto"
        >
          Software Developer &amp; AI Automation Specialist —{" "}
          <span className="text-indigo-600 dark:text-indigo-400">
            Helping Businesses Automate Operations &amp; Build Custom Web Applications
          </span>
        </motion.p>

        {/* Description */}
        <motion.p
          {...fade(0.3)}
          className="mt-5 text-base text-gray-500 dark:text-gray-500 max-w-2xl mx-auto leading-relaxed"
        >
          I build automated systems that reclaim your team&apos;s time — so you can focus on growth, not spreadsheets.
        </motion.p>

        {/* CTAs */}
        <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-indigo-500/25"
          >
            Book Free Consultation <ArrowRight size={16} />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-500 text-gray-700 dark:text-gray-300 font-semibold px-6 py-3 rounded-xl transition-all hover:scale-[1.02]"
          >
            View Case Studies
          </Link>
          <a
            href={data.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center w-12 h-12 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-500 text-gray-700 dark:text-gray-300 rounded-xl transition-all hover:scale-[1.02]"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={data.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center w-12 h-12 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-500 text-gray-700 dark:text-gray-300 rounded-xl transition-all hover:scale-[1.02]"
          >
            <LinkedinIcon size={18} />
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          {...fade(0.5)}
          className="mt-14 inline-flex flex-wrap items-center justify-center divide-x divide-gray-200 dark:divide-white/10 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm"
        >
          {[
            { value: "5+", label: "Years Experience" },
            { value: "35%", label: "Higher Recovery Rates" },
            { value: "20%", label: "Faster Support" },
            { value: "15+ hrs/wk", label: "Saved Per Team" },
            { value: "100%", label: "Data Integrity" },
          ].map((s) => (
            <div key={s.label} className="px-5 py-4 text-center">
              <p className="text-xl font-black text-indigo-600 dark:text-indigo-400">{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5 whitespace-nowrap">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-400"
      >
        <span className="text-[11px] tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
