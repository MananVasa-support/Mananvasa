import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountingNumber from './common/CountingNumber';

export default function CredentialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const credentials = [
    { title: "CA · ICAI", sub: "Reads financials like a surgeon reads a scan" },
    { title: "IIM Calcutta", sub: "Advanced Sales & Marketing — demand architecture" },
    { title: "IIM Kozhikode", sub: "Project Management — decisions into deliverables" },
    { title: "CFA Level 3 · USA", sub: "Global financial lens — valuation, capital, wealth" },
    { title: "Harvard · Erhard-Jensen Fdn", sub: "Former Global Brand Ambassador — ontological leadership" },
    { title: "Ascent Foundation", sub: "Knowledge Guru · Harsh Mariwala / Marico Ltd" },
    { title: "ICAI WIRC", sub: "1,700+ Chartered Accountants trained" },
    { title: "NM College · SVKM University", sub: "Top 50 Entrepreneurs · Ideas with Intent" }
  ];

  return (
    <section ref={ref} className="bg-[#F7F4EF] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col md:flex-row justify-between items-start mb-10 gap-8"
        >
          <div>
            <div className="text-[11px] text-[#CC0000] tracking-widest uppercase font-poppins font-semibold">
              AUTHORITY & FORMATION
            </div>
            <h2 className="font-poppins font-bold text-[40px] md:text-[48px] text-[#0A0A0A] max-w-sm mt-3 leading-tight tracking-tight">
              The intersection most occupy only one corner of.
            </h2>
          </div>
          
          <div className="md:block max-w-[240px] mt-4">
            <p className="font-poppins font-bold italic text-[11px] text-[#888] leading-tight border-l-2 border-[#CC0000] pl-4 py-1">
              "The credential he values most is not his CA, not IIM, not CFA. 
              It is this: <span className="text-[#CC0000]"><CountingNumber value="21 years" delay={0.2} /></span>. <span className="text-[#CC0000]"><CountingNumber value="200+ businesses" delay={0.4} /></span>. Results still standing."
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {credentials.map((cred, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.25, 0.46, 0.45, 0.94], 
                delay: 0.1 + i * 0.05,
                type: "spring",
                stiffness: 260,
                damping: 20
              }}
              className="bg-white/50 border border-[#CC0000]/30 p-6 flex items-start gap-4 group hover:border-[#CC0000] hover:bg-white/80 transition-all duration-300"
            >
              <div className="font-poppins font-bold text-[28px] text-[#CC0000] leading-none mt-0.5 transition-colors">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <h3 className="font-poppins font-bold text-[15px] text-[#0A0A0A] leading-tight">
                  {cred.title}
                </h3>
                <p className="font-poppins font-medium text-[12px] text-[#777] mt-1.5 leading-snug">
                  {cred.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
