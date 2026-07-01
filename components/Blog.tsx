"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import data from "@/data/portfolio.json";

export default function Blog() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="blog" className="py-28 px-5 bg-gray-50 dark:bg-[#080d17]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-2">Blog</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            Insights &amp;{" "}
            <span className="gradient-text">Articles</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5">
          {data.blog.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className="group bg-white dark:bg-white/3 border border-gray-100 dark:border-white/6 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-200 dark:hover:border-indigo-500/20 transition-all duration-300 flex flex-col"
            >
              <p className="text-xs text-gray-400 dark:text-gray-600 font-medium mb-3">{post.date}</p>
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1 mb-4">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-xs font-semibold text-indigo-500 hover:underline inline-flex items-center gap-1 mt-auto"
              >
                Read more <ArrowRight size={12} />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
