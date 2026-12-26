"use client";

import React, { useState, useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolioData";
import { Reveal } from "./MotionPrimitives";

export const About = () => {
  const { about } = portfolioData;
  const [activePrinciple, setActivePrinciple] = useState<number>(0);
  const principleRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll-active highlight for principles cards
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    principleRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActivePrinciple(index);
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.2 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Subtle Outlined Scrolling Marquee Watermark Background */}
      <div
        className="pointer-events-none select-none absolute top-14 left-0 right-0 overflow-hidden opacity-80 -z-0"
        aria-hidden="true"
      >
        <div className="animate-marquee-slow flex whitespace-nowrap w-max">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="marquee-stroke text-[72px] sm:text-[120px] lg:text-[150px] font-extrabold tracking-tight uppercase leading-none pr-12"
            >
              BUILD • SHIP • SCALE • CLEAN CODE • FULL STACK •{" "}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/25 rounded-full mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Behind the Code
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            A developer who values intentional craft, readable logic, and seamless interaction.
          </p>
        </Reveal>

        {/* Quick Stats Strip */}
        <Reveal delay={0.05} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {about.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-5 rounded-2xl bg-white/80 dark:bg-slate-900/55 border border-slate-200 dark:border-white/10 backdrop-blur-sm hover:border-sky-500/40 transition-all duration-200 shadow-sm dark:shadow-none"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                {stat.label}
              </span>
              <span className="block text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                {stat.value}
              </span>
            </div>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
          {/* Left Column: Bio & Core Facts (No dark/grayscale photo per user request) */}
          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white leading-snug border-l-4 border-sky-500 dark:border-sky-400 pl-4">
              {about.introHeading}
            </div>

            {about.bioParagraphs.map((paragraph, index) => (
              <p key={index} className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {paragraph}
              </p>
            ))}

            {/* Structured Details Box */}
            <div className="flex flex-col gap-4 mt-3 p-6 bg-white/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm dark:shadow-none">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 pb-3.5 border-b border-slate-200/80 dark:border-white/5">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider sm:min-w-[110px]">
                  Location
                </span>
                <span className="text-sm text-slate-800 dark:text-slate-200 sm:text-right font-medium">
                  {about.details.location}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 pb-3.5 border-b border-slate-200/80 dark:border-white/5">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider sm:min-w-[110px]">
                  Education
                </span>
                <span className="text-sm text-slate-800 dark:text-slate-200 sm:text-right font-medium">
                  {about.details.education}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4 pb-3.5 border-b border-slate-200/80 dark:border-white/5">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider sm:min-w-[110px]">
                  Career Goal
                </span>
                <span className="text-sm text-slate-800 dark:text-slate-200 sm:text-right font-medium">
                  {about.details.careerGoals}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-4">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider sm:min-w-[110px]">
                  Languages
                </span>
                <span className="text-sm text-slate-800 dark:text-slate-200 sm:text-right font-medium">
                  {about.details.languages}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Scroll-Active Development Principles */}
          <div className="flex flex-col gap-5">
            {about.principles.map((principle, index) => {
              const isFocused = activePrinciple === index;
              return (
                <Reveal key={principle.title} delay={0.08 + index * 0.06}>
                  <div
                    ref={(el) => {
                      principleRefs.current[index] = el;
                    }}
                    onMouseEnter={() => setActivePrinciple(index)}
                    className={`p-6 rounded-2xl backdrop-blur-md transition-all duration-300 border ${
                      isFocused
                        ? "bg-white dark:bg-slate-900/95 border-sky-500/50 dark:border-sky-400/50 shadow-xl shadow-sky-500/10 translate-x-1"
                        : "bg-white/75 dark:bg-slate-900/60 border-slate-200 dark:border-white/10 hover:border-sky-500/40"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <span
                        className={`font-mono text-xs px-2.5 py-0.5 rounded font-semibold transition-colors duration-300 ${
                          isFocused
                            ? "bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950"
                            : "text-sky-600 dark:text-sky-400 bg-sky-500/10"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {principle.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
