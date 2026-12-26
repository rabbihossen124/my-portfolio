"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import personalPhoto from "@/assat/photo-1.png";
import { portfolioData } from "@/data/portfolioData";
import { ArrowUpRightIcon, DownloadIcon, CodeWindowIcon } from "./Icons";

const ROLES = [
  "Full Stack Developer",
  "Next.js & React Developer",
  "MERN Stack Developer",
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const Hero = () => {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Smooth typewriter effect for role subtitle
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 260);
    } else {
      const nextLength = isDeleting ? displayText.length - 1 : displayText.length + 1;
      timeout = setTimeout(
        () => setDisplayText(currentRole.slice(0, nextLength)),
        isDeleting ? 38 : 68
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="min-h-screen flex items-center pt-32 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-12 lg:gap-16">
        {/* Left Column: Text & CTAs */}
        <div className="flex flex-col items-start z-10 order-2 lg:order-1">
          {/* Availability Badge */}
          {personal.availability.isAvailable ? (
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-medium text-sky-700 dark:text-sky-300 mb-6"
              title={personal.availability.helperNote}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500" />
              </span>
              <span>{personal.availability.statusText}</span>
            </motion.div>
          ) : (
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-500/10 border border-slate-500/20 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-slate-500" aria-hidden="true" />
              <span>Currently fully committed</span>
            </motion.div>
          )}

          {/* Greeting with Waving Hand */}
          <motion.div
            {...fadeUp(0.1)}
            className="flex items-center gap-2 text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 mb-2"
          >
            <span>Hey there</span>
            <span className="animate-wave-hand text-lg sm:text-xl" aria-hidden="true">
              👋
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.16)}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 dark:from-white dark:via-sky-200 dark:to-sky-400 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </motion.h1>

          {/* Animated Typing Role */}
          <motion.div
            {...fadeUp(0.22)}
            className="flex items-center gap-2.5 text-xl sm:text-2xl lg:text-3xl font-bold mb-6 min-h-[2.4rem]"
          >
            <span className="w-1 h-7 rounded-full bg-sky-500 dark:bg-sky-400" aria-hidden="true" />
            <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 dark:from-sky-400 dark:via-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">
              {displayText}
            </span>
            <span
              className="inline-block w-[2.5px] h-7 bg-sky-500 dark:bg-sky-400 animate-pulse"
              aria-hidden="true"
            />
          </motion.div>

          <motion.p
            {...fadeUp(0.27)}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-9"
          >
            {personal.shortBio}
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div
            {...fadeUp(0.32)}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-full bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-300 transition-all duration-200 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5"
            >
              <span>View My Projects</span>
              <ArrowUpRightIcon size={16} />
            </a>

            <a
              href="#resume"
              className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-full bg-white/80 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-200 dark:border-white/12 hover:border-sky-400/50 transition-all duration-200 hover:-translate-y-0.5 backdrop-blur-sm shadow-sm dark:shadow-none"
            >
              <DownloadIcon size={16} />
              <span>Resume &amp; Education</span>
            </a>
          </motion.div>

          {/* Tech Quick Highlights */}
          <motion.div
            {...fadeUp(0.38)}
            className="w-full pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-3"
          >
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">
              Tech Stack:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {["TypeScript", "React", "Next.js", "Tailwind CSS", "REST APIs"].map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-500/40 hover:bg-sky-500/10 transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Floating Photo + Orbital Rings + Rotating Seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center items-center relative order-1 lg:order-2 mb-4 lg:mb-0"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] aspect-[1/1.15]">
            {/* Ambient Sky-Blue Glow */}
            <div
              className="animate-glow-pulse absolute top-1/2 left-1/2 w-[92%] h-[92%] bg-radial from-sky-500/25 via-blue-500/10 to-transparent blur-3xl pointer-events-none -z-0"
              aria-hidden="true"
            />

            {/* Concentric Subtle Orbital Rings Around Photo */}
            <div
              className="animate-spin-slow absolute -inset-4 rounded-full border border-dashed border-sky-500/25 dark:border-sky-400/20 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-8 rounded-full border border-sky-500/15 dark:border-sky-400/10 pointer-events-none"
              aria-hidden="true"
            />

            {/* Floating Photo Frame */}
            <div className="animate-float-slow relative w-full h-full z-10">
              <div className="group relative w-full h-full rounded-3xl overflow-hidden border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900/90 shadow-2xl shadow-slate-900/15 dark:shadow-black/70 hover:border-sky-500/50 transition-all duration-300">
                <Image
                  src={personalPhoto}
                  alt={`${personal.name} - ${personal.role}`}
                  className="object-cover object-top w-full h-full transition-transform duration-700 group-hover:scale-[1.03]"
                  priority
                  sizes="(max-width: 768px) 320px, 420px"
                />

                {/* Floating Status / Tech Pill */}
                <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-xl bg-white/90 dark:bg-[#06090e]/85 backdrop-blur-md border border-slate-200/80 dark:border-white/15 flex items-center gap-3 shadow-xl">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/15 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                    <CodeWindowIcon size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {personal.role}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {personal.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Rotating Circular Sky-Blue Badge Seal (Bottom-Left Overlap) */}
              <div
                className="hidden sm:flex absolute -top-5 -right-5 w-24 h-24 rounded-full bg-white/90 dark:bg-[#080d17]/90 backdrop-blur-md border border-sky-500/35 shadow-lg shadow-sky-500/20 items-center justify-center pointer-events-none z-20"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full animate-spin-slow p-1"
                >
                  <defs>
                    <path
                      id="heroSealCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-sky-600 dark:fill-sky-400 text-[8.2px] font-bold uppercase tracking-[0.22em]">
                    <textPath href="#heroSealCircle" startOffset="0%">
                      FULL STACK DEVELOPER • BUILD •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute text-sky-600 dark:text-sky-400 font-mono text-xs font-bold">
                  &lt;/&gt;
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
