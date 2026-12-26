"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData, SkillItem } from "@/data/portfolioData";
import { SkillLogo } from "./SkillIcons";
import { Reveal } from "./MotionPrimitives";

export const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 rounded-full mb-4">
            Skills &amp; Technologies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Technical Toolset
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            Technologies and tooling I utilize to design, build, test, and deliver modern web software.
          </p>
        </Reveal>

        <div className="flex flex-col gap-10">
          {skills.categories.map((category, catIndex) => {
            const categoryItems = skills.items.filter((item: SkillItem) => item.category === category);
            if (categoryItems.length === 0) return null;

            return (
              <Reveal key={category} delay={catIndex * 0.05} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-white">{category}</h3>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {categoryItems.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(idx * 0.04, 0.25),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group flex items-center gap-3.5 p-4 rounded-xl bg-slate-900/60 border border-white/10 backdrop-blur-sm transition-all duration-200 hover:bg-slate-900/90 hover:border-sky-500/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/10 cursor-default"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-white/[0.08] group-hover:border-sky-500/40 group-hover:scale-105">
                        <SkillLogo name={skill.name} size={22} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-white">{skill.name}</span>
                        <span className="text-xs text-slate-500">{category}</span>
                      </div>
                      {skill.highlight && (
                        <div className="w-1.5 h-1.5 rounded-full bg-sky-400 ml-auto opacity-70" title="Core technology" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
