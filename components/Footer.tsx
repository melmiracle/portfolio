import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { Mail, Code2 } from "lucide-react";
import data from "@/data/portfolio.json";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-white/5 text-gray-500">
      <div className="max-w-6xl mx-auto px-5 py-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand + tagline */}
          <div>
            <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-base mb-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
                <Code2 size={14} className="text-white" />
              </div><span>Emil<span className="text-indigo-400">.dev</span></span>
            </div>
            <p className="text-xs text-gray-600 max-w-xs">
              Software Developer & AI Automation Specialist based in Valenzuela City, PH.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-500">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-gray-900 dark:hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-2">
            <a
              href={data.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-white/5 hover:bg-gray-300 dark:hover:bg-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-white/5 hover:bg-indigo-600 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-white transition-all"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${data.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-white/5 hover:bg-gray-300 dark:hover:bg-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-200 dark:border-white/5 text-xs text-gray-400 dark:text-gray-700 text-center">
          © {new Date().getFullYear()} Emil.dev. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
