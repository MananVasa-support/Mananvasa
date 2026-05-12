import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const PhilosophySection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const philosophyPillars = [
    {
      title: "UNPRECEDENTED GROWTH",
      description: "We deliver results that are not incremental or marginal. We exist to produce transformations that have no precedent in your business history."
    },
    {
      title: "RELENTLESS PERSISTENCE",
      description: "We do not stop. Not when it is difficult, not when the system resists, and not when the founder pushes back. The work continues until it is finished."
    },
    {
      title: "ABSOLUTE COMMITMENT",
      description: "We do not advise, suggest, or plan. We make things happen. The gap between intention and reality is closed through direct action."
    },
    {
      title: "IMPECCABLE EXCELLENCE",
      description: "Good enough is the enemy. We are impeccable at every level of engagement—from the systems we build to the habits we enforce."
    }
  ];

  const constitutionPrinciples = [
    {
      title: "RADICAL TRUTH",
      description: "Our thinking, saying, and actions are in absolute sync. Facts and reality are our only evidence. Narrative and opinion are disregarded."
    },
    {
      title: "SINGLE-VERSION HONESTY",
      description: "There is only one version of us. You will get the same answers regardless of who you ask or when you ask. We operate without a mask."
    },
    {
      title: "TOTAL INTEGRITY",
      description: "We are who we say we are. We do what we say we do. Nothing more, nothing less, and absolutely no exceptions."
    },
    {
      title: "UNFILTERED COMMUNICATION",
      description: "If there is a doubt, it is spoken. We prioritize clarity over comfort. Over-communication is the standard; silence is the risk."
    }
  ];

  return (
    <section ref={ref} id="philosophy" className="bg-white py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* --- OPENING DECLARATION --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-20 text-center max-w-4xl mx-auto"
        >
          <div className="text-[11px] text-[#CC0000] tracking-[0.4em] uppercase font-poppins font-bold mb-6">
            PHILOSOPHY & CONSTITUTION
          </div>
          
          <h2 className="font-poppins font-bold text-[32px] md:text-[52px] text-black leading-[1.1] tracking-tight mb-8">
            We are the SPACE in which ideas and intentions become New Tangible Realities.
          </h2>
          
          <div className="w-16 h-1 bg-[#CC0000] mx-auto mb-8" />
          
          <p className="font-poppins font-medium text-[18px] md:text-[22px] text-black/60 leading-relaxed italic">
            "What have we lived, if we did not make a difference in the world? The purpose of my life is to make people live fully and freely."
          </p>
        </motion.div>

        {/* --- THE PHILOSOPHY --- */}
        <div className="mb-16">
          <div className="flex items-center gap-6 mb-12">
            <h3 className="text-[14px] text-black font-poppins font-black tracking-[0.3em] uppercase whitespace-nowrap">
              THE PHILOSOPHY
            </h3>
            <div className="h-px bg-black/10 w-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophyPillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative p-10 border border-black/5 bg-[#FAFAFA] hover:bg-white hover:scale-[1.03] -hover:translate-y-2 hover:shadow-[0_30px_60px_rgba(153,0,0,0.15)] transition-all duration-500 rounded-sm overflow-hidden cursor-default"
              >
                {/* Background Glow Effect (Darker/Intense) */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,0,0,0.06),transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                {/* Glowing Red Line Effect (Darker/Intense) */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent overflow-hidden z-10">
                  <div className="w-full h-full bg-[#990000] -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out shadow-[0_0_25px_#990000]" />
                </div>
                
                <div className="relative z-10">
                  <div className="text-[#990000] font-poppins font-bold text-[11px] mb-6 tracking-widest">
                    PILLAR 0{index + 1}
                  </div>
                  <h4 className="text-black font-poppins font-bold text-[18px] mb-6 leading-tight tracking-tight">
                    {pillar.title}
                  </h4>
                  <p className="text-black/50 font-poppins text-[14px] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- THE CONSTITUTION --- */}
        <div>
          <div className="flex items-center gap-6 mb-12">
            <h3 className="text-[14px] text-black font-poppins font-black tracking-[0.3em] uppercase whitespace-nowrap">
              THE CONSTITUTION
            </h3>
            <div className="h-px bg-black/10 w-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {constitutionPrinciples.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                className="group relative p-10 border border-black/5 bg-[#FAFAFA] hover:bg-white hover:scale-[1.03] -hover:translate-y-2 hover:shadow-[0_30px_60px_rgba(153,0,0,0.15)] transition-all duration-500 rounded-sm overflow-hidden cursor-default"
              >
                {/* Background Glow Effect (Darker/Intense) */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,0,0,0.06),transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Glowing Red Line Effect (Darker/Intense) */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-transparent overflow-hidden z-10">
                  <div className="w-full h-full bg-[#990000] -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out shadow-[0_0_25px_#990000]" />
                </div>

                <div className="relative z-10">
                  <div className="text-[#990000] font-poppins font-bold text-[11px] mb-6 tracking-widest">
                    PRINCIPLE 0{index + 1}
                  </div>
                  <h4 className="text-black font-poppins font-bold text-[18px] mb-6 leading-tight tracking-tight">
                    {principle.title}
                  </h4>
                  <p className="text-black/50 font-poppins text-[14px] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- CLOSING --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 pt-12 border-t border-black/5 text-center"
        >
          <p className="font-poppins font-bold text-[14px] text-black/30 tracking-[0.2em] uppercase">
            Implementation over knowledge. Reality over theory.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;
