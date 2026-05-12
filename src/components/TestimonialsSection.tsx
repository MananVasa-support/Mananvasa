import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';
import CountingNumber from './common/CountingNumber';

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const badges = [
    { value: "4.9 / 5", label: "100+ Google Reviews", icon: true },
    { value: "100+", label: "Named LinkedIn Recommendations" },
    { value: "89%", label: "of 1,300 surveyed report 2x–3x growth" }
  ];

  const testimonials = [
    {
      quote: "Our sales conversion improved from 13% to 31%. We've grown from ₹36 Cr to ₹120 Cr in 3 years — thanks to Manan's tools and practical implementation.",
      result: "₹36 Cr → ₹120 Cr",
      name: "Rupesh Jain",
      role: "Founder & CEO, Candere by Kalyan Jewellers"
    },
    {
      quote: "Sold 15% stake at ₹250 Cr valuation. Before Manan, 10% had sold at ₹50 Cr. Sales tripled in 3 months. I call him my Clarity Guru.",
      result: "₹50 Cr → ₹250 Cr valuation",
      name: "Vicky Mahendru",
      role: "Founder & CEO, Precious Alloys Pvt Ltd"
    },
    {
      quote: "In 15 years I've attended 50 trainings. Manan is the finest. He pushed and chased me relentlessly — equity AUM grew from ₹700 Cr to ₹3,00,000 Cr.",
      result: "₹700 Cr → ₹3,000 Cr AUM",
      name: "Nimesh Mehta",
      role: "Director Sales, ASK Investment Managers"
    },
    {
      quote: "Brought outstanding from ₹9.6 Cr to ₹3 Cr in 60 days. Recovered ₹2 Cr declared bad debt for over 18 months.",
      result: "₹2 Cr recovered",
      name: "Shrawan Chaudhary",
      role: "MD, SM Express Logistics"
    },
    {
      quote: "A rare breed who walks the talk. He unearthed speech habits that ran my life — but I never knew they existed.",
      result: "naukri.com · C-Suite",
      name: "Chintan Thakkar",
      role: "CFO & Executive Director, naukri.com"
    }
  ];

  return (
    <section ref={ref} className="bg-[#F7F4EF] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-10"
        >
          <div className="text-[11px] text-[#CC0000] tracking-widest uppercase font-poppins font-bold">
            WHAT FOUNDERS, CXOs & DIRECTORS SAY
          </div>
          <h2 className="font-poppins font-bold text-[40px] md:text-[52px] text-[#0A0A0A] mt-3 tracking-tighter leading-tight">
            100+ names. 100+ companies. Zero prompting.
          </h2>
        </motion.div>

        <div className="flex justify-center gap-6 mb-12 flex-wrap">
          {badges.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.05 * i }}
              className="frost-glass rounded-none px-8 py-5 flex items-center gap-4"
            >
              {badge.icon && <Star className="w-5 h-5 text-[#CC0000] fill-[#CC0000]" />}
               <span className="font-poppins font-bold text-[32px] text-[#0A0A0A] leading-none">
                <CountingNumber value={badge.value} delay={0} duration={0.8} />
              </span>
              <span className="font-poppins font-bold text-[12px] text-[#555] leading-snug max-w-[150px]">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 + 0.05 * i }}
              className="frost-glass rounded-none p-8 border-l-[3px] border-l-[#CC0000] relative overflow-hidden break-inside-avoid hover:-translate-y-0.5 transition-transform duration-300"
            >
              <div className="font-poppins font-bold italic text-[80px] text-[#CC0000]/10 absolute -top-4 left-2 pointer-events-none leading-none">
                "
              </div>
              
              <p className="font-poppins font-semibold italic text-[15px] text-[#333] leading-relaxed relative z-10 mb-8">
                {testimonial.quote}
              </p>

              <div className="inline-flex bg-[#CC0000]/10 px-3 py-1.5 rounded-none mb-6">
                <span className="font-medium text-[12px] text-[#CC0000] tracking-[0.04em]">
                  {testimonial.result}
                </span>
              </div>

              <div>
                <div className="font-poppins font-bold text-[14px] text-[#0A0A0A]">
                  {testimonial.name}
                </div>
                <div className="font-poppins font-semibold text-[12px] text-[#888] mt-1">
                  {testimonial.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
