"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, SkillItem } from "@/data/portfolioData";
import { SkillLogo } from "./SkillIcons";
import { Reveal } from "./MotionPrimitives";

interface OrbitRingConfig {
  id: string;
  radius: number;
  duration: number;
  direction: "cw" | "ccw";
  skills: SkillItem[];
}

const STAR_DOTS = [
  { top: "12%", left: "16%", size: 2, opacity: 0.45 },
  { top: "20%", left: "82%", size: 2.5, opacity: 0.55 },
  { top: "32%", left: "10%", size: 1.5, opacity: 0.35 },
  { top: "40%", left: "90%", size: 2, opacity: 0.5 },
  { top: "68%", left: "14%", size: 2, opacity: 0.45 },
  { top: "75%", left: "84%", size: 1.5, opacity: 0.4 },
  { top: "86%", left: "24%", size: 2.5, opacity: 0.5 },
  { top: "88%", left: "72%", size: 2, opacity: 0.35 },
  { top: "10%", left: "58%", size: 1.5, opacity: 0.4 },
  { top: "54%", left: "6%", size: 2, opacity: 0.35 },
];

export const Skills = () => {
  const { skills } = portfolioData;
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [orbitExpanded, setOrbitExpanded] = useState<boolean>(true);
  const [showAllGrid, setShowAllGrid] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const innerSkills = skills.items.slice(0, 6);
  const middleSkills = skills.items.slice(6, 13);
  const outerSkills = skills.items.slice(13);

  const rings: OrbitRingConfig[] = [
    { id: "inner", radius: 108, duration: 24, direction: "cw", skills: innerSkills },
    { id: "middle", radius: 184, duration: 34, direction: "ccw", skills: middleSkills },
    { id: "outer", radius: 262, duration: 46, direction: "cw", skills: outerSkills },
  ];

  const isSkillHighlighted = (skill: SkillItem) =>
    activeCategory === "All" || skill.category === activeCategory;

  return (
    <section id="skills" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/25 rounded-full mb-4">
            Skills &amp; Technologies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 uppercase">
            Interactive{" "}
            <span className="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 dark:from-sky-400 dark:via-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Click the center <strong className="text-sky-600 dark:text-sky-400">ME</strong> button to collapse/expand the orbit, or hover any icon to inspect.
          </p>
        </Reveal>

        {/* Category Quick Filter Pills */}
        <Reveal delay={0.05} className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {(["All", ...skills.categories] as const).map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  if (!orbitExpanded) setOrbitExpanded(true);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 border-sky-500 dark:border-sky-400 shadow-md shadow-sky-500/25 font-semibold"
                    : "bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white hover:border-sky-400/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </Reveal>

        {/* Interactive Orbital Stage */}
        <Reveal delay={0.08} className="relative flex flex-col items-center">
          <div className="relative w-full flex items-center justify-center h-[350px] sm:h-[490px] md:h-[590px]">
            <div
              className="orbit-stage relative w-[590px] h-[590px] shrink-0 scale-[0.57] sm:scale-[0.80] md:scale-100 origin-center select-none"
              data-paused={isPaused ? "true" : "false"}
            >
              {/* Subtle Ambient Glow */}
              <div
                className="absolute inset-10 rounded-full bg-radial from-sky-500/15 via-blue-500/5 to-transparent blur-2xl pointer-events-none"
                aria-hidden="true"
              />
              {STAR_DOTS.map((dot, idx) => (
                <span
                  key={idx}
                  className="absolute rounded-full bg-sky-500/50 dark:bg-sky-200 pointer-events-none animate-pulse"
                  style={{
                    top: dot.top,
                    left: dot.left,
                    width: dot.size,
                    height: dot.size,
                    opacity: dot.opacity,
                    animationDelay: `${idx * 0.4}s`,
                  }}
                  aria-hidden="true"
                />
              ))}

              {/* Concentric Dotted Orbit Rings (Expandable via Center ME Button) */}
              <AnimatePresence>
                {orbitExpanded &&
                  rings.map((ring) => {
                    const diameter = ring.radius * 2;
                    const count = ring.skills.length;
                    const ringClass =
                      ring.direction === "cw" ? "orbit-ring-cw" : "orbit-ring-ccw";

                    return (
                      <motion.div
                        key={ring.id}
                        initial={{ opacity: 0, scale: 0.35 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.35 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className={`${ringClass} absolute top-1/2 left-1/2 rounded-full border border-dashed border-sky-500/30 dark:border-sky-400/25 pointer-events-none`}
                        style={
                          {
                            width: diameter,
                            height: diameter,
                            marginLeft: -ring.radius,
                            marginTop: -ring.radius,
                            "--orbit-duration": `${ring.duration}s`,
                          } as React.CSSProperties
                        }
                      >
                        {ring.skills.map((skill, idx) => {
                          const angle = (360 / count) * idx;
                          const highlighted = isSkillHighlighted(skill);
                          const isHovered = hoveredSkill?.name === skill.name;

                          return (
                            <div
                              key={skill.name}
                              className="absolute top-1/2 left-1/2 pointer-events-none"
                              style={{
                                transform: `rotate(${angle}deg) translateY(-${ring.radius}px) rotate(-${angle}deg)`,
                              }}
                            >
                              <div className="orbit-counter pointer-events-auto">
                                <button
                                  type="button"
                                  onMouseEnter={() => setHoveredSkill(skill)}
                                  onMouseLeave={() => setHoveredSkill(null)}
                                  onFocus={() => setHoveredSkill(skill)}
                                  onBlur={() => setHoveredSkill(null)}
                                  onClick={() =>
                                    setHoveredSkill((prev) =>
                                      prev?.name === skill.name ? null : skill
                                    )
                                  }
                                  aria-label={`${skill.name} (${skill.category})`}
                                  className={`group relative -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                                    isHovered
                                      ? "bg-white dark:bg-slate-900 border-2 border-sky-500 dark:border-sky-400 scale-125 shadow-[0_0_24px_rgba(56,189,248,0.65)] z-30"
                                      : highlighted
                                      ? "bg-white/95 dark:bg-[#08101c]/95 border border-sky-500/45 dark:border-sky-400/45 shadow-[0_0_16px_rgba(56,189,248,0.2)] hover:border-sky-400 hover:shadow-[0_0_22px_rgba(56,189,248,0.5)]"
                                      : "bg-slate-100/80 dark:bg-[#08101c]/70 border border-slate-200 dark:border-white/10 opacity-30"
                                  }`}
                                >
                                  <SkillLogo name={skill.name} size={23} />

                                  {/* Floating Tooltip Card */}
                                  {isHovered && (
                                    <div className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-2 rounded-xl bg-white dark:bg-[#0b1322]/95 border border-sky-500/40 dark:border-sky-400/40 shadow-xl shadow-slate-900/15 dark:shadow-black/70 pointer-events-none z-40">
                                      <span className="block text-[9px] font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400 leading-none mb-1">
                                        Skill • {skill.category}
                                      </span>
                                      <span className="block text-sm font-bold text-slate-900 dark:text-white leading-tight">
                                        {skill.name}
                                      </span>
                                      <span
                                        className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2.5 h-2.5 bg-white dark:bg-[#0b1322] border-r border-b border-sky-500/40 dark:border-sky-400/40 rotate-45"
                                        aria-hidden="true"
                                      />
                                    </div>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    );
                  })}
              </AnimatePresence>

              {/* Center Interactive "ME" Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div
                    className="animate-spin-slow absolute w-[124px] h-[124px] rounded-full border border-dashed border-sky-500/45 dark:border-sky-400/40 pointer-events-none"
                    aria-hidden="true"
                  />
                  {!orbitExpanded && (
                    <div
                      className="absolute w-[166px] h-[166px] rounded-full border border-sky-400/20 animate-ping pointer-events-none"
                      aria-hidden="true"
                    />
                  )}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setOrbitExpanded((prev) => !prev)}
                    className="relative w-24 h-24 rounded-full bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 text-white dark:text-slate-950 font-extrabold text-lg tracking-wider shadow-[0_0_38px_rgba(56,189,248,0.5)] hover:shadow-[0_0_52px_rgba(56,189,248,0.8)] transition-shadow duration-300 flex flex-col items-center justify-center cursor-pointer"
                    title={orbitExpanded ? "Click to collapse orbit" : "Click to explore stack"}
                  >
                    <span>ME</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-85">
                      {orbitExpanded ? "Collapse" : "Explore"}
                    </span>
                  </motion.button>
                </div>

                {!orbitExpanded && (
                  <span className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-sky-600 dark:text-sky-400">
                    Explore Stack
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Live Inspected Skill Bar + Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 text-xs text-slate-600 dark:text-slate-300 shadow-sm dark:shadow-none">
              <span className="w-2 h-2 rounded-full bg-sky-500 dark:bg-sky-400 animate-pulse" />
              {hoveredSkill ? (
                <span>
                  <strong className="text-slate-900 dark:text-white">{hoveredSkill.name}</strong>{" "}
                  <span className="text-slate-500 dark:text-slate-400">({hoveredSkill.category})</span>
                </span>
              ) : (
                <span>
                  Hover any orbiting icon or click{" "}
                  <strong className="text-sky-600 dark:text-sky-400">ME</strong>
                </span>
              )}
            </div>

            {orbitExpanded && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="px-3.5 py-2 rounded-full bg-white/80 dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.09] border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
              >
                {isPaused ? "Resume Orbit" : "Pause Orbit"}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="px-3.5 py-2 rounded-full bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-xs font-semibold text-sky-600 dark:text-sky-300 transition-colors cursor-pointer"
            >
              {showAllGrid ? "Hide Skill Cards" : "View All Skills List"}
            </button>
          </div>
        </Reveal>

        {/* Expandable Structured Skill Cards */}
        <AnimatePresence>
          {showAllGrid && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: 12 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden mt-12"
            >
              <div className="flex flex-col gap-10 pt-6 border-t border-slate-200 dark:border-white/10">
                {skills.categories
                  .filter((cat) => activeCategory === "All" || activeCategory === cat)
                  .map((category) => {
                    const categoryItems = skills.items.filter(
                      (item: SkillItem) => item.category === category
                    );
                    if (categoryItems.length === 0) return null;

                    return (
                      <div key={category} className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            {category}
                          </h3>
                          <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {categoryItems.map((skill) => (
                            <div
                              key={skill.name}
                              className="group flex items-center gap-3.5 p-4 rounded-xl bg-white/85 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 backdrop-blur-sm transition-all duration-200 hover:border-sky-500/45 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/10"
                            >
                              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:border-sky-500/40 group-hover:scale-105">
                                <SkillLogo name={skill.name} size={22} />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                                  {skill.name}
                                </span>
                                <span className="text-xs text-slate-500">{category}</span>
                              </div>
                              {skill.highlight && (
                                <div
                                  className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 ml-auto opacity-75"
                                  title="Core technology"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
