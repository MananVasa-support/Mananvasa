import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <section ref={ref} className="bg-[#CC0000] py-24 px-6 text-center overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden select-none">
        <span className="font-cormorant italic text-[80px] md:text-[140px] text-white/5 whitespace-nowrap">
          #NoGyaanOnlyGain
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10"
      >
        <h2 className="font-cormorant font-semibold text-[42px] md:text-[54px] lg:text-[64px] text-white leading-tight max-w-3xl mx-auto">
          You already know<br />something has to<br />change.
        </h2>

        <p className="font-cormorant italic text-[20px] md:text-[24px] text-white/70 mt-4">
          How much longer will you wait?
        </p>

        <p className="font-light text-[15px] text-white/60 mt-4 max-w-lg mx-auto leading-relaxed">
          Every month without a system is a month of avoidable chaos. 
          Every year without redesign is a year your business runs you 
          instead of the other way around.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <motion.a
            href="/apply.html"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white text-[#CC0000] font-medium text-[14px] tracking-widest px-10 py-4 rounded-none hover:bg-[#F7F4EF] transition-colors uppercase no-underline inline-block"
          >
            Apply for BSS Cohort →
          </motion.a>
          <motion.a
            href="/apply.html"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-transparent border border-white/50 text-white text-[14px] px-10 py-4 rounded-none hover:bg-white/10 transition-colors no-underline inline-block"
          >
            Book Free Orientation First →
          </motion.a>
        </div>

        <p className="font-light text-[12px] text-white/40 mt-6 tracking-widest uppercase">
          Application-based · Max 20 founders · No obligation on free orientation
        </p>
      </motion.div>
    </section>
  );
}
