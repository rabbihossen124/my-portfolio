"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { ArrowUpIcon } from "./Icons";

/**
 * Lightweight twinkling starfield canvas (sky-blue + soft white particles)
 */
export const StarfieldBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;

    interface Star {
      x: number;
      y: number;
      r: number;
      alpha: number;
      speed: number;
      sky: boolean;
    }

    let stars: Star[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(65, Math.floor((canvas.width * canvas.height) / 26000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.5,
        alpha: Math.random() * 0.6 + 0.15,
        speed: Math.random() * 0.015 + 0.004,
        sky: Math.random() > 0.55,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tick += 1;

      for (const s of stars) {
        const pulse = prefersReducedMotion
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(tick * s.speed * 2.5 + s.x));
        if (theme === "dark") {
          ctx.fillStyle = s.sky
            ? `rgba(56, 189, 248, ${pulse})`
            : `rgba(226, 232, 240, ${pulse * 0.65})`;
        } else {
          ctx.fillStyle = s.sky
            ? `rgba(14, 165, 233, ${pulse * 0.35})`
            : `rgba(100, 116, 139, ${pulse * 0.18})`;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-10"
      aria-hidden="true"
    />
  );
};

/**
 * Dual-layer sky-blue custom cursor on desktop fine-pointer devices
 */
export const CustomCursor = () => {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;

    document.documentElement.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest("a, button, input, textarea, [role='button']");
      if (interactive !== hoverRef.current) {
        hoverRef.current = interactive;
        setHoveringInteractive(interactive);
      }
    };

    const onLeave = () => setVisible(false);

    const follow = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          hoverRef.current ? 1.45 : 1
        })`;
      }
      rafId = requestAnimationFrame(follow);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(follow);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-sky-500 dark:bg-sky-400 pointer-events-none z-[100] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[99] transition-[border-color,background-color] duration-150 ${
          hoveringInteractive
            ? "border-sky-400 bg-sky-400/10"
            : "border-sky-500/55 dark:border-sky-400/55 bg-transparent"
        }`}
        aria-hidden="true"
      />
    </>
  );
};

/**
 * Floating circular Back-to-Top button at bottom-right
 */
export const FloatingBackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-sky-400/35 text-sky-600 dark:text-sky-400 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-400 dark:hover:text-slate-950 shadow-lg shadow-slate-900/10 dark:shadow-sky-500/20 flex items-center justify-center transition-colors duration-200 cursor-pointer"
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUpIcon size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
