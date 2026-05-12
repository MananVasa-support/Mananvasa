import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { X, Check } from 'lucide-react';

export default function DistinctionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const oldWays = [
    "Teaches concepts — leaves implementation to you",
    "Delivers a report and disappears",
    "Creates inspiration that expires by Monday",
    "100–500 people with a generic playbook",
    "One trainer — doesn't know your name or numbers",
    "No accountability structure after the event",
    "Advises and exits when the session ends"
  ];

  const manansWay = [
    "Builds systems inside your business — no willpower required",
    "Maximum 20 founders — no exceptions, ever",
    "One dedicated Implementer per founder, per business",
    "Stays until systems are live and results are in writing",
    "Alternate-day accountability — drift not permitted",
    "Architect. Build. Execute. Deliver.",
    "Free repeat until investment is recovered in writing"
  ];

  return (
    <section ref={ref} className="bg-[#F7F4EF] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-2xl"
        >
          <div className="text-[11px] text-[#CC0000] tracking-widest uppercase font-poppins font-semibold">THE DISTINCTION</div>
          <h2 className="font-poppins font-bold text-[60px] md:text-[72px] text-[#0A0A0A] leading-[1.05] mt-3 tracking-tighter">
            Not a coach.<br />
            Not a consultant.<br />
            Not an advisor.
          </h2>
          <div className="w-20 h-1 bg-[#CC0000] mt-8" />
        </motion.div>

        <div className="h-[32px]" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="frost-glass rounded-none p-10 hover:-translate-y-0.5 transition-transform duration-300"
          >
            <h3 className="font-poppins font-bold text-[24px] text-[#0A0A0A]">Every Other Approach</h3>
            <div className="h-px bg-black/10 mt-4 mb-8" />
            
            <div className="flex flex-col">
              {oldWays.map((item, i) => (
                <div key={i} className="flex items-start gap-4 py-4 border-b border-black/5 last:border-0">
                  <X className="w-4 h-4 text-[#CC0000] opacity-60 mt-1 flex-shrink-0" />
                  <span className="font-poppins font-semibold text-[14px] text-[#444] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="bg-[#0A0A0A] rounded-none p-10 hover:-translate-y-0.5 transition-transform duration-300"
          >
            <h3 className="font-poppins font-bold text-[24px] text-white">Manan's Way</h3>
            <div className="h-px bg-[#CC0000]/30 mt-4 mb-8" />
            
            <div className="flex flex-col">
              {manansWay.map((item, i) => (
                <div key={i} className="flex items-start gap-4 py-4 border-b border-[#CC0000]/20 last:border-0">
                  <Check className="w-4 h-4 text-[#CC0000] mt-1 flex-shrink-0" />
                  <span className="font-poppins font-semibold text-[14px] text-[#EEE] leading-relaxed">
                    {item.includes('Maximum 20 founders — no exceptions, ever') ? (
                      <span className="text-[#CC0000] font-bold">{item}</span>
                    ) : item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="h-[40px]" />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
          className="text-center font-poppins font-bold italic text-[22px] md:text-[28px] text-[#888] max-w-4xl mx-auto leading-tight"
        >
          The credential he values most: 21 years. 200+ businesses.<br />
          Results still standing.
        </motion.p>
      </div>
    </section>
  );
}
