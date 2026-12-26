import React from "react";
import Image from "next/image";
import personalPhoto from "@/assat/photo-1.png";
import { portfolioData } from "@/data/portfolioData";
import {
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
  MailIcon,
} from "./Icons";
import { BackToTop } from "./BackToTop";

export const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = 2026;

  return (
    <footer className="bg-slate-100/90 dark:bg-[#04060a] border-t border-slate-200 dark:border-white/10 pt-16 pb-12 text-slate-600 dark:text-slate-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-10 border-b border-slate-200 dark:border-white/10">
          {/* Brand with Personal Photo Logo */}
          <div className="flex items-center gap-3">
            <div
              className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-sky-500/60 dark:border-sky-400/60 shadow-[0_0_10px_rgba(56,189,248,0.3)] shrink-0 bg-white dark:bg-slate-900"
              title={personal.name}
            >
              <Image
                src={personalPhoto}
                alt={personal.name}
                className="object-cover object-top w-full h-full"
                width={40}
                height={40}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {personal.name}
              </span>
              <span className="text-xs text-slate-500">
                {personal.role} • Modern Web Applications
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {personal.socialLinks.github && (
              <a
                href={personal.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/35 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={18} />
              </a>
            )}

            {personal.socialLinks.linkedin && (
              <a
                href={personal.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/35 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={18} />
              </a>
            )}

            {personal.socialLinks.twitter && (
              <a
                href={personal.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/35 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                aria-label="X (Twitter) Profile"
              >
                <TwitterIcon size={18} />
              </a>
            )}

            <a
              href={`mailto:${personal.email}`}
              className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/35 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              aria-label="Email Me Directly"
            >
              <MailIcon size={18} />
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} {personal.name}. All rights reserved. Built with{" "}
            <span className="text-sky-600 dark:text-sky-400 font-medium">
              Next.js &amp; Tailwind CSS
            </span>
            .
          </p>

          <BackToTop />
        </div>
      </div>
    </footer>
  );
};
