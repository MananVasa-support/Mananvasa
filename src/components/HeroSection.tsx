import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

function CountingNumber({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      delay: 0.5,
      onUpdate: (latest) => setDisplayValue(Math.round(latest).toLocaleString()),
    });
    return controls.stop;
  }, [value, duration]);

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 300 }}
      className="inline-block"
    >
      {displayValue}{suffix}
    </motion.span>
  );
}

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4';

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* ════════════════════════════════════
          BACKGROUND VIDEO — z-0 (fixed so it stays while scrolling)
          ════════════════════════════════════ */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      {/* ════════════════════════════════════
          OVERLAY LAYER 1 — Dark scrim
          ════════════════════════════════════ */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{ background: 'rgba(0, 0, 0, 0.52)' }}
      />

      {/* ════════════════════════════════════
          OVERLAY LAYER 2 — Bottom blur only
          ════════════════════════════════════ */}
      <div
        className="fixed inset-0 z-[2] pointer-events-none"
        style={{
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 30%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 30%)',
        }}
      />

      {/* ════════════════════════════════════
          HERO CONTENT — Centred layout, z-10
          ════════════════════════════════════ */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pt-32 sm:pt-0">
        {/* ── TOP MICRO-LABEL ── */}
        <div
          className="animate-blur-fade-up liquid-glass rounded-full inline-flex items-center gap-2 px-4 py-1.5 mx-auto mb-7"
          style={{ animationDelay: '200ms' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse-dot flex-shrink-0" />
          <span className="text-xs font-bold text-white/90 tracking-[0.08em] whitespace-nowrap font-poppins">
            <span className="hidden sm:inline">
              <CountingNumber value={21} suffix=" YEARS" /> &nbsp;·&nbsp; 
              <CountingNumber value={1500} suffix="+ FOUNDERS" /> &nbsp;·&nbsp; 
              <CountingNumber value={200} suffix="+ INDUSTRIES" />
            </span>
            <span className="sm:hidden text-[10px]">
              <CountingNumber value={21} suffix=" YRS" /> · 
              <CountingNumber value={1500} suffix="+ FOUNDERS" /> · 
              <CountingNumber value={200} suffix="+ IND." />
            </span>
          </span>
        </div>

        {/* ── MAIN HEADLINE ── */}
        <div
          className="animate-blur-fade-up max-w-2xl mx-auto mb-5"
          style={{ animationDelay: '350ms' }}
        >
          <h1
            className="leading-[1.1] font-poppins"
            style={{
              fontSize: 'clamp(1.75rem, 5vw, 3rem)',
              letterSpacing: '-0.02em',
            }}
          >
            <span className="block text-white font-light">He doesn't <span className="text-white font-semibold">advise.</span></span>
            <span className="block text-white font-light">He doesn't <span className="text-white font-semibold">train.</span></span>
            <span className="block text-white font-light">He doesn't <span className="text-white font-semibold">motivate.</span></span>

            <div className="h-2" />

            <span className="block text-white font-light italic">
              He stays until it's <span className="text-white font-semibold not-italic">done.</span>
            </span>
          </h1>
        </div>

        {/* ── SUB LINE ── */}
        <p
          className="animate-blur-fade-up text-sm font-semibold text-white/60 tracking-[0.1em] mx-auto mb-10 font-poppins"
          style={{ animationDelay: '500ms' }}
        >
          Business Transformation Architect &nbsp;·&nbsp; Mumbai, India
        </p>

        {/* ── CTA BUTTONS ── */}
        <div
          className="animate-blur-fade-up flex flex-col sm:flex-row flex-wrap justify-center gap-3 w-full sm:w-auto mb-12"
          style={{ animationDelay: '650ms' }}
        >
          <a href="/apply.html" className="bg-white text-black rounded-full font-medium text-sm px-7 py-3 hover:bg-gray-100 transition-colors cursor-pointer w-full sm:w-auto flex items-center justify-center">
            Apply for BSS Cohort →
          </a>
          <a href="/apply.html" className="liquid-glass rounded-full text-white text-sm font-light px-7 py-3 cursor-pointer w-full sm:w-auto flex items-center justify-center">
            Book Free Orientation
          </a>
        </div>

        {/* ── BOTTOM TRUST LINE ── */}
        <p
          className="animate-blur-fade-up text-xs font-light text-white/30 tracking-[0.08em] mx-auto"
          style={{ animationDelay: '800ms' }}
        >
          Application-based &nbsp;·&nbsp; Max 20 founders, no exceptions &nbsp;·&nbsp; #NoGyaanOnlyGain
        </p>
      </div>

    </section>
  );
}
