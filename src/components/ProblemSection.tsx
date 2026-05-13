import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const problems = [
    "Does your business slow down when you're unavailable for 3+ days?",
    "Is your strategy in your head — not on paper, not known by your team?",
    "Do you regularly firefight and do work your team should handle?",
    "Do you lack a live financial dashboard showing the real truth?",
    "Do teams escape accountability because KRAs aren't defined?",
    "Has revenue been flat for 12+ months despite your full effort?",
    "Do you experience cash-flow anxiety despite doing decent revenue?",
    "Have you hired coaches or consultants — and find yourself still stuck?"
  ];

  return (
    <section ref={ref} className="bg-[#0A0A0A] py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(204,0,0,0.12)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[11px] text-[#CC0000] tracking-[0.18em] uppercase font-poppins font-bold"
        >
          THE STRUCTURAL PROBLEM
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          className="font-poppins font-bold text-[56px] md:text-[72px] text-white leading-[1.1] max-w-3xl mt-4 tracking-tighter"
        >
          Are you running<br />your business —<br />or is it running you?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          className="font-poppins font-semibold text-[16px] text-[#888] mt-6 max-w-lg leading-relaxed"
        >
          Answer honestly. Four or more familiar answers —<br />
          this work was built for exactly where you are.
        </motion.p>

        <div className="h-[40px]" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A1A1A] w-full">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
              className="bg-[#0A0A0A] p-8 text-left border border-white/5"
            >
              <div className="font-poppins font-bold text-[32px] text-[#CC0000] leading-none">
                {String(i + 1).padStart(2, '0')}
              </div>
              <p className="font-poppins font-semibold text-[14px] text-[#EEE] leading-relaxed mt-4">
                {problem}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="h-[40px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <p className="font-poppins font-bold text-[24px] text-white">
            YES to 4 or more? BSS was built for exactly where you are.
          </p>
          
          <a href="/apply.html" className="bg-[#CC0000] text-white font-medium text-[14px] tracking-widest px-8 py-4 rounded-none hover:bg-[#AA0000] transition-colors mt-8 uppercase no-underline">
            Apply for Your Cohort Conversation →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
