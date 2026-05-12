import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountingNumber from './common/CountingNumber';

export default function ResultsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const results = [
    {
      company: "Candere by Kalyan Jewellers",
      badge: "Online Retail",
      duration: "5-yr engagement",
      metrics: [
        { before: "13%", after: "31%", label: "Sales Conversion Rate" },
        { before: "₹36 Cr", after: "₹120 Cr", label: "Revenue in 3 years" }
      ],
      summary: "Significant multi-channel expansion resulting in an acquisition by Kalyan Jewellers."
    },
    {
      company: "DiaGold",
      badge: "Jewellery Exports",
      duration: "4-year engagement",
      metrics: [
        { before: "Loss", after: "₹6.5 Cr", label: "Net Profit" },
        { before: "₹29 Cr", after: "₹160 Cr", label: "Turnover" }
      ],
      summary: "Restructured operations and market positioning to achieve exponential global reach."
    },
    {
      company: "Kompress India",
      badge: "Manufacturing",
      duration: "6-year engagement",
      metrics: [
        { before: "₹29 Cr", after: "₹84 Cr", label: "Revenue" },
        { before: "14 wks", after: "8.5 wks", label: "Production Turnaround" }
      ],
      summary: "Streamlined manufacturing processes leading to massive capacity unblocking."
    },
    {
      company: "Amjey Chemtrade",
      badge: "Chemical Trading",
      duration: "14 months",
      metrics: [
        { before: "₹250 Cr", after: "₹400 Cr", label: "Revenue in 14 months" },
        { before: "-", after: "18", label: "New customers in 4 months" }
      ],
      summary: "Aggressive B2B acquisition strategy unlocking new geographic territories."
    },
    {
      company: "SM Express Logistics",
      badge: "Logistics",
      duration: "Logistics",
      metrics: [
        { before: "₹9.6 Cr", after: "₹3 Cr", label: "Outstanding cleared in 60 days" },
        { before: "-", after: "₹2 Cr", label: "Bad debt fully recovered" }
      ],
      summary: "Implemented rigorous financial controls and working capital management systems."
    },
    {
      company: "Sunniva Encom LLP",
      badge: "Industrial",
      duration: "FY 2021–22",
      metrics: [
        { before: "-", after: "471%", label: "Growth" },
        { before: "-", after: "+12%", label: "Profitability" }
      ],
      summary: "Rapid scaling achieved through disciplined capital allocation and margin protection."
    }
  ];

  return (
    <section ref={ref} id="results" className="bg-[#F2EDE6] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <div className="text-[11px] text-[#CC0000] tracking-widest uppercase font-poppins font-medium">
            <CountingNumber value="21 YEARS" delay={0} duration={0.8} /> OF DOCUMENTED EVIDENCE
          </div>
          <h2 className="font-poppins font-semibold text-[48px] md:text-[64px] text-[#0A0A0A] leading-[1.1] tracking-tight mt-4">
            Real businesses.<br />Real numbers.<br />Real names.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {results.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-white/40 border border-white/60 p-8 md:p-10 flex flex-col hover:border-[#CC0000]/30 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="bg-[#CC0000] text-white text-[9px] px-2 py-0.5 tracking-widest uppercase mb-3 inline-block font-poppins font-bold">
                    {card.badge}
                  </span>
                  <h3 className="font-poppins font-bold text-[32px] text-[#0A0A0A] leading-tight tracking-tight">
                    {card.company}
                  </h3>
                  <p className="font-poppins font-bold text-[12px] text-[#888] mt-1 uppercase tracking-widest">
                    {card.duration}
                  </p>
                </div>
              </div>

              <p className="font-poppins font-semibold text-[15px] text-[#555] leading-relaxed mb-10 flex-grow">
                {card.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {card.metrics.map((metric, j) => (
                  <div 
                    key={j}
                    className="bg-white/80 p-5 border-l-[3px] border-l-[#CC0000] shadow-sm"
                  >
                    <div className="font-poppins font-bold text-[28px] text-[#0A0A0A] leading-none mb-1">
                      {metric.before !== "-" && (
                        <span className="text-[#CCC] font-bold text-[16px] line-through mr-2">
                          <CountingNumber value={metric.before} delay={0} duration={0.5} />
                        </span>
                      )}
                      <span className="text-[#CC0000]">
                        <CountingNumber value={metric.after} delay={0} duration={0.8} />
                      </span>
                    </div>
                    <div className="font-poppins text-[10px] text-[#666] uppercase tracking-widest font-bold">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-black/10">
                <button className="text-[11px] font-bold text-[#0A0A0A] uppercase tracking-widest hover:text-[#CC0000] transition-colors cursor-pointer flex items-center gap-2">
                  View Methodology <span className="text-lg font-bold">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
