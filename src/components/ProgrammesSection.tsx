import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check } from 'lucide-react';

export default function ProgrammesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  return (
    <section ref={ref} id="work-with-me" className="bg-[#F2EDE6] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-10"
        >
          <div className="text-[11px] text-[#CC0000] tracking-widest uppercase font-poppins font-semibold">
            THREE WAYS TO WORK WITH MANAN
          </div>
          <h2 className="font-poppins font-bold text-[48px] md:text-[64px] text-[#0A0A0A] max-w-2xl mt-3 leading-tight tracking-tight">
            One standard: he stays until it is done.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="frost-glass rounded-none p-8 flex flex-col hover:-translate-y-0.5 transition-transform duration-300"
          >
            <div>
              <span className="inline-block border border-[#0A0A0A]/40 text-[#333] font-bold text-[10px] tracking-[0.1em] px-3 py-1 rounded-none uppercase">
                START HERE
              </span>
              <h3 className="font-poppins font-bold text-[32px] text-[#0A0A0A] mt-4 leading-tight">
                Productivity Shastra
              </h3>
              <p className="font-poppins font-semibold text-[14px] text-[#666] mt-1">
                6-Week Cohort · 5 Live Workshops
              </p>
            </div>
            
            <div className="h-px bg-black/5 my-6" />
            
            <div className="flex flex-col gap-3">
              {[
                "Make It Happen Framework©",
                "Time Auditor©, Power Planner©, Reason Eliminator©",
                "Bi-weekly Implementer hand-holding",
                "96% save 2–3 hours daily — permanently",
                "Free repeat until investment recovered"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-3.5 h-3.5 text-[#CC0000] mt-1 flex-shrink-0" />
                  <span className="font-poppins font-medium text-[14px] text-[#444] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex-1" />
            
            <div className="mt-6">
              <p className="font-light text-[13px] text-[#999] mb-4">Free orientation available</p>
              <a href="/apply.html" className="w-full border border-[#0A0A0A]/20 text-[#0A0A0A] block text-center font-medium text-[13px] px-6 py-3 rounded-none hover:border-[#CC0000] hover:text-[#CC0000] transition-colors no-underline">
                Book Free Orientation →
              </a>
            </div>
          </motion.div>

          {/* Card 2 - Flagship */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="bg-[#0A0A0A] p-10 relative overflow-hidden flex flex-col md:scale-105 z-10 hover:-translate-y-0.5 transition-transform duration-300 shadow-2xl"
          >
            <div className="absolute top-0 inset-x-0 h-[3px] bg-[#CC0000]" />
            
            <div>
              <span className="inline-block bg-[#CC0000] text-white font-bold text-[10px] tracking-widest px-3 py-1 rounded-none uppercase mt-2">
                FLAGSHIP · MOST SOUGHT AFTER
              </span>
              <h3 className="font-poppins font-bold text-[36px] text-white mt-4 leading-tight">
                Business Scale-Up Shastra™
              </h3>
              <p className="font-poppins font-semibold text-[14px] text-[#AAA] mt-1">
                6-Month Closed Implementation Cohort
              </p>
            </div>
            
            <div className="h-px bg-[#CC0000]/20 my-6" />
            
            <div className="flex flex-col gap-3">
              {[
                "Maximum 20 founders — no exceptions, ever",
                "1 dedicated Implementer per founder",
                "12 modules · 12 live systems built inside your business",
                "₹2 Cr – ₹100 Cr turnover · 200+ industries",
                "Manan leads every group session live",
                "Free repeat until ROI confirmed in writing"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-3.5 h-3.5 text-[#CC0000] mt-1 flex-shrink-0" />
                  <span className="font-poppins font-medium text-[14px] text-[#EEE] leading-relaxed">
                    {item.includes('Maximum 20 founders') ? (
                      <span className="text-[#CC0000] font-bold">{item}</span>
                    ) : item}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="flex-1" />
            
            <div className="mt-8">
              <div className="font-poppins font-bold text-[28px] text-white">₹3,00,000 + GST</div>
              <div className="font-poppins font-bold text-[12px] text-[#CC0000] mt-1">Increasing to ₹5,00,000 from April 2026</div>
              <a 
                href="/apply.html"
                className="w-full bg-[#CC0000] text-white block text-center font-medium text-[14px] py-4 rounded-none hover:bg-[#AA0000] transition-colors mt-6 uppercase tracking-wider no-underline"
              >
                Apply for Cohort Conversation →
              </a>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
            className="frost-glass rounded-none p-8 flex flex-col hover:-translate-y-0.5 transition-transform duration-300"
          >
            <div>
              <span className="inline-block border border-[#0A0A0A]/40 text-[#333] font-bold text-[10px] tracking-[0.1em] px-3 py-1 rounded-none uppercase">
                MOST INTENSIVE
              </span>
              <h3 className="font-poppins font-bold text-[32px] text-[#0A0A0A] mt-4 leading-tight">
                One-to-One Implementation
              </h3>
              <p className="font-poppins font-semibold text-[14px] text-[#666] mt-1">
                Manan personally in your business
              </p>
            </div>
            
            <div className="h-px bg-black/5 my-6" />
            
            <div className="flex flex-col gap-3">
              {[
                "Direct access to Manan — no delegation",
                "Fully customised to one business only",
                "Covers family business & succession planning",
                "No end date — ends when results are permanent",
                "Very limited · By application only"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className="w-3.5 h-3.5 text-[#CC0000] mt-1 flex-shrink-0" />
                  <span className="font-poppins font-medium text-[14px] text-[#444] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex-1" />
            
            <div className="mt-6 pt-4">
              <button className="w-full border border-[#0A0A0A]/20 text-[#0A0A0A] font-medium text-[13px] px-6 py-3 rounded-none hover:border-[#CC0000] hover:text-[#CC0000] transition-colors">
                Call +91 80970 10410 →
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
