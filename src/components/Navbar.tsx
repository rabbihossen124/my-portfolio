"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import personalPhoto from "@/assat/photo-1.png";
import { portfolioData } from "@/data/portfolioData";
import { useTheme } from "./ThemeProvider";
import { MenuIcon, CloseIcon, MailIcon } from "./Icons";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-5xl mx-auto rounded-full backdrop-blur-xl transition-all duration-300 border px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-3 ${
          isScrolled
            ? "bg-white/90 dark:bg-[#080d17]/85 border-sky-500/25 dark:border-sky-400/25 shadow-xl shadow-slate-900/10 dark:shadow-black/60"
            : "bg-white/75 dark:bg-[#080d17]/70 border-slate-200/90 dark:border-white/12 shadow-lg shadow-slate-900/5 dark:shadow-black/40"
        }`}
      >
        {/* Brand: Personal Circular Photo + Name */}
        <Link
          href="#hero"
          className="group flex items-center gap-2.5 no-underline shrink-0 pl-0.5"
          aria-label={`${portfolioData.personal.name} - Home`}
        >
          <div
            className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-sky-500/70 dark:border-sky-400/70 shadow-[0_0_12px_rgba(56,189,248,0.3)] transition-transform duration-300 group-hover:scale-105 shrink-0 bg-slate-100 dark:bg-slate-900"
            title={portfolioData.personal.name}
          >
            <Image
              src={personalPhoto}
              alt={portfolioData.personal.name}
              className="object-cover object-top w-full h-full"
              priority
              width={36}
              height={36}
            />
          </div>
          <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white">
            {portfolioData.personal.name}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main Navigation" className="hidden md:block">
          <ul className="flex items-center gap-1 list-none m-0 p-0">
            {navLinks.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={item.label} className="relative">
                  <a
                    href={item.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors duration-200 inline-block ${
                      isActive
                        ? "text-sky-700 dark:text-sky-300"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-sky-500/12 dark:bg-sky-400/15 border border-sky-500/30 dark:border-sky-400/35 -z-0"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Controls: Theme Toggle, CTA, Mobile Button */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Dark / Light Theme Pill Switch */}
          <button
            type="button"
            onClick={toggleTheme}
            className="relative w-14 h-8 rounded-full bg-slate-200/80 dark:bg-slate-900/90 border border-slate-300/80 dark:border-sky-400/30 p-1 flex items-center transition-colors duration-300 cursor-pointer"
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              className={`w-6 h-6 rounded-full bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 flex items-center justify-center shadow-md shadow-sky-500/30 ${
                theme === "dark" ? "ml-auto" : "mr-auto"
              }`}
            >
              {theme === "dark" ? (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </motion.span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs lg:text-sm font-semibold px-4 py-2 rounded-full bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-300 transition-all duration-200 shadow-md shadow-sky-500/25 hover:-translate-y-0.5"
          >
            <MailIcon size={15} />
            <span>Let&apos;s Talk</span>
          </a>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-200/70 dark:bg-white/5 border border-slate-300/70 dark:border-white/10 text-slate-800 dark:text-white hover:text-sky-500 dark:hover:text-sky-400 transition-all duration-200 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <CloseIcon size={19} /> : <MenuIcon size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="pointer-events-auto mt-2.5 max-w-md mx-auto rounded-3xl bg-white/95 dark:bg-[#080d17]/95 backdrop-blur-xl border border-slate-200 dark:border-sky-400/25 p-5 flex flex-col gap-3 shadow-2xl md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <ul className="flex flex-col gap-2 list-none m-0 p-0">
            {navLinks.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium border transition-all duration-200 ${
                      isActive
                        ? "bg-sky-500/10 border-sky-500/35 text-sky-600 dark:text-sky-300"
                        : "text-slate-700 dark:text-slate-300 bg-slate-100/70 dark:bg-white/[0.02] border-slate-200/80 dark:border-white/5 hover:border-sky-400/40"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="opacity-50">→</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 w-full text-sm font-semibold px-5 py-2.5 rounded-full bg-sky-500 dark:bg-sky-400 text-white dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-300 transition-all duration-200 shadow-md shadow-sky-500/25"
            onClick={() => setMobileMenuOpen(false)}
          >
            <MailIcon size={16} />
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
};
