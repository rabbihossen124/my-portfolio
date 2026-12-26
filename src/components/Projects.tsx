"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData, ProjectItem } from "@/data/portfolioData";
import { ExternalLinkIcon, GitHubIcon, CloseIcon } from "./Icons";
import { Reveal } from "./MotionPrimitives";

const filterOptions = ["All", "Full Stack", "Frontend"] as const;
type FilterOption = (typeof filterOptions)[number];

export const Projects = () => {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/25 rounded-full mb-4">
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Selected Projects
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            A showcase of web applications focusing on clean interfaces, robust code, and smooth performance.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.05} className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/85 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 backdrop-blur-sm shadow-sm dark:shadow-none">
            {filterOptions.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white dark:text-slate-950"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-sky-500 dark:bg-sky-400 rounded-full -z-0"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Projects Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: ProjectItem) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col rounded-2xl bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 hover:border-sky-500/45 shadow-sm hover:shadow-xl hover:shadow-sky-500/10"
              >
                {/* Card Browser Mockup Header & Screenshot */}
                <div className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-white/10 flex flex-col overflow-hidden">
                  {/* Browser Title Bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100/95 dark:bg-slate-950/95 border-b border-slate-200/80 dark:border-white/5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(244,63,94,0.4)]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,0.4)]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
                    </div>
                    <div className="flex items-center gap-2">
                      {project.category && (
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-200/80 dark:bg-white/[0.04] border border-slate-300/70 dark:border-white/10 text-slate-600 dark:text-slate-400">
                          {project.category}
                        </span>
                      )}
                      {project.status && (
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 font-medium tracking-wide">
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Screenshot / Visual */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-slate-950">
                    {project.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="block relative w-full h-full cursor-pointer text-left"
                        title={`View details for ${project.title}`}
                      >
                        <Image
                          src={project.imageUrl}
                          alt={`${project.title} preview screenshot`}
                          fill
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/35 backdrop-blur-[1px]">
                          <span className="px-4 py-2 rounded-full bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 text-xs font-bold shadow-lg shadow-sky-500/30">
                            View Project Details
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="p-6 flex flex-col justify-between h-full opacity-85">
                        <div className="w-3/5 h-2 rounded-full bg-sky-500/20" />
                        <div className="h-2 rounded-full bg-slate-300 dark:bg-white/[0.06]" />
                        <div className="grid grid-cols-3 gap-1.5 mt-1">
                          <div className="h-9 rounded-md bg-slate-200 dark:bg-white/[0.03] border border-dashed border-slate-300 dark:border-white/10" />
                          <div className="h-9 rounded-md bg-slate-200 dark:bg-white/[0.03] border border-dashed border-slate-300 dark:border-white/10" />
                          <div className="h-9 rounded-md bg-slate-200 dark:bg-white/[0.03] border border-dashed border-slate-300 dark:border-white/10" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5 tracking-tight group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                    {project.summary}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 flex-1 text-sm font-semibold py-2 px-3 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/25 hover:bg-sky-500 dark:hover:bg-sky-400 hover:text-white dark:hover:text-slate-950 hover:border-sky-500 dark:hover:border-sky-400 transition-all duration-200 shadow-sm"
                        title={`Visit live demo for ${project.title}`}
                      >
                        <ExternalLinkIcon size={15} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center flex-1 text-sm font-medium py-2 px-3 rounded-lg bg-slate-100 dark:bg-white/[0.02] text-slate-500 border border-slate-200 dark:border-white/5 opacity-60">
                        <span>Demo In Progress</span>
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 flex-1 text-sm font-semibold py-2 px-3 rounded-lg bg-slate-100/80 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition-all duration-200"
                        title={`View repository for ${project.title}`}
                      >
                        <GitHubIcon size={16} />
                        <span>Code</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0b111e] border border-slate-200 dark:border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-950/80 border border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-sky-400/50 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon size={18} />
              </button>

              {selectedProject.imageUrl && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-white/10">
                  <Image
                    src={selectedProject.imageUrl}
                    alt={`${selectedProject.title} screenshot`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8 flex flex-col gap-5">
                <div>
                  {selectedProject.category && (
                    <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 rounded-full mb-3">
                      {selectedProject.category}
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-300 text-sm font-semibold transition-all duration-200"
                    >
                      <ExternalLinkIcon size={15} />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-200 dark:border-white/15 text-sm font-semibold transition-all duration-200"
                    >
                      <GitHubIcon size={16} />
                      <span>View Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
