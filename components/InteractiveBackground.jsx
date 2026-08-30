"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/lib/ThemeContext";

const RADIUS = 220;
const LINK_DIST = 70;

export default function InteractiveBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef(null);
  const dotsRef = useRef([]);
  const scrollRef = useRef({ y: 0, velocity: 0 });
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;

    function buildDots() {
      const spacing = width < 640 ? 46 : 34;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ ox: c * spacing, oy: r * spacing });
        }
      }
      dotsRef.current = dots;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
      if (reducedMotion) draw();
    }

    function onMouseMove(e) {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    }
    function onTouchMove(e) {
      if (e.touches[0]) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
      }
    }
    function onLeave() {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    }
    function onScroll() {
      const y = window.scrollY;
      scrollRef.current.velocity = y - scrollRef.current.y;
      scrollRef.current.y = y;
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const { x: mx, y: my } = mouseRef.current;
      const dots = dotsRef.current;
      const isLight = themeRef.current === "light";
      const baseRGB = isLight ? "20,20,26" : "237,237,234";
      const baseAlpha = isLight ? 0.11 : 0.09;

      // scroll velocity decays each frame and gently boosts push strength
      const velocity = Math.min(Math.abs(scrollRef.current.velocity), 60);
      scrollRef.current.velocity *= 0.85;
      const scrollBoost = 1 + velocity / 120;

      const lit = []; // dots currently inside the cursor's radius, for the line pass

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.ox - mx;
        const dy = d.oy - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let px = d.ox;
        let py = d.oy;
        let radius = 1.3;
        let fill = `rgba(${baseRGB},${baseAlpha})`;

        if (dist < RADIUS) {
          const t = 1 - dist / RADIUS;
          const push = t * 16 * scrollBoost;
          const angle = Math.atan2(dy, dx);
          px = d.ox + Math.cos(angle) * push;
          py = d.oy + Math.sin(angle) * push;
          radius = 1.3 + t * 2.8;
          const hue = 32 + (1 - t) * 190;
          const alpha = baseAlpha + t * (isLight ? 0.6 : 0.9);
          const light = isLight ? 42 - t * 8 : 58 + t * 8;
          fill = `hsla(${hue}, 88%, ${light}%, ${alpha})`;
          lit.push({ x: px, y: py, t });
        }

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
      }

      // sparse connective lines — only between dots both lit by the cursor,
      // so the "network" feeling stays local to where the light is, not
      // a permanent web across the whole page
      const lineAlphaBase = isLight ? 0.14 : 0.16;
      for (let i = 0; i < lit.length; i++) {
        for (let j = i + 1; j < lit.length; j++) {
          const a = lit[i];
          const b = lit[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const strength = (a.t + b.t) / 2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isLight
              ? `rgba(20,20,26,${lineAlphaBase * strength})`
              : `rgba(255,255,255,${lineAlphaBase * strength})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) rafRef.current = requestAnimationFrame(draw);
    }

    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
      } else if (!reducedMotion) {
        rafRef.current = requestAnimationFrame(draw);
      }
    }

    resize();
    scrollRef.current.y = window.scrollY;
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (!reducedMotion) rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
}
