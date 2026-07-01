import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import data from "@/data/portfolio.json";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return data.blog.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = data.blog.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Emil M. Betana`,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = data.blog.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="pt-24 pb-20 px-5 bg-white dark:bg-gray-950 min-h-screen">
      <article className="max-w-3xl mx-auto">
        <Link
          href="/about#blog"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-500 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to articles
        </Link>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-3">{post.date}</p>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="prose prose-sm dark:prose-invert max-w-none text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>
      </article>
    </main>
  );
}
