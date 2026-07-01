"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Zap, Database, Settings, BarChart2, FileText } from "lucide-react";
import Link from "next/link";
import data from "@/data/portfolio.json";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe size={20} />,
  Zap: <Zap size={20} />,
  Database: <Database size={20} />,
  Settings: <Settings size={20} />,
  BarChart: <BarChart2 size={20} />,
  FileText: <FileText size={20} />,
};

const gradients = [
  "from-indigo-500 to-violet-500",
  "from-violet-500 to-pink-500",
  "from-pink-500 to-rose-400",
  "from-cyan-400 to-indigo-500",
  "from-amber-400 to-orange-500",
  "from-emerald-400 to-cyan-500",
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="services" className="py-28 px-5 bg-gray-50 dark:bg-[#080d17]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">Capabilities</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
              AI Automation &amp; Full-Stack{" "}
              <span className="gradient-text">Development Services</span>
            </h2>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" as const }}
              className="group bg-white dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-200 dark:hover:border-indigo-500/20 transition-all duration-300"
            >
              <div className="p-6 flex flex-col gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {iconMap[svc.icon] ?? <Globe size={20} />}
                </div>

                <h3 className="font-bold text-gray-900 dark:text-white text-base">{svc.title}</h3>

                {/* Problem */}
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-rose-500 dark:text-rose-400 mb-1">Problem</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{svc.problem}</p>
                </div>

                {/* Solution */}
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-1">Solution</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{svc.solution}</p>
                </div>

                {/* Outcome */}
                <div className="bg-emerald-50 dark:bg-emerald-500/8 rounded-xl px-4 py-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-1">Outcome</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{svc.outcome}</p>
                </div>
              </div>

              <div className="px-6 pb-5">
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-indigo-500 hover:underline inline-flex items-center gap-1"
                >
                  Contact for quote →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
