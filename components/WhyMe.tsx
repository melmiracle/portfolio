"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Clock, Zap, Shield, TrendingUp, MessageSquare, Layers,
} from "lucide-react";
import Link from "next/link";
import data from "@/data/portfolio.json";

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock size={20} />,
  Zap: <Zap size={20} />,
  Shield: <Shield size={20} />,
  TrendingUp: <TrendingUp size={20} />,
  MessageSquare: <MessageSquare size={20} />,
  Layers: <Layers size={20} />,
};

const gradients = [
  "from-indigo-500 to-violet-500",
  "from-violet-500 to-pink-500",
  "from-emerald-400 to-cyan-500",
  "from-amber-400 to-orange-500",
  "from-pink-500 to-rose-400",
  "from-cyan-400 to-indigo-500",
];

export default function WhyMe() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-28 px-5 bg-gray-50 dark:bg-[#080d17]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">
            The Value
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white max-w-xl">
            Why hire me over a{" "}
            <span className="gradient-text">generic developer?</span>
          </h2>
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-500 max-w-lg">
            I focus on solving business challenges, eliminating repetitive work, and
            building systems with clear, measurable outcomes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.whyMe.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
              className="bg-white dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl p-6 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/20 hover:border-gray-200 dark:hover:border-white/10 transition-all group"
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                {iconMap[item.icon] ?? <Zap size={20} />}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl px-7 py-5"
        >
          <div>
            <p className="font-bold text-gray-900 dark:text-white text-sm">Ready to work together?</p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
              Let&apos;s discuss your project — I typically reply within 24 hours.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:scale-[1.02]"
          >
            Get in Touch →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
