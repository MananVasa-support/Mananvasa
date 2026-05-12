import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  icon: React.ReactNode;
  items: FAQItem[];
}

function AccordionItem({ item, index, isOpen, onToggle }: { item: FAQItem; index: number; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className={`border-b border-[#1A1A1A] last:border-b-0 transition-colors duration-300 ${isOpen ? 'bg-[#0F0F0F]' : ''}`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 py-6 px-6 text-left cursor-pointer group"
      >
        <span className={`font-poppins font-semibold text-[15px] leading-relaxed transition-colors duration-300 ${isOpen ? 'text-[#CC0000]' : 'text-white/90 group-hover:text-white'}`}>
          {item.question}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 mt-0.5 ${
          isOpen 
            ? 'border-[#CC0000] bg-[#CC0000] text-white rotate-0' 
            : 'border-white/20 text-white/40 group-hover:border-white/40'
        }`}>
          {isOpen ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-7 pr-16">
              <div className="w-8 h-[2px] bg-[#CC0000] mb-4" />
              <p className="font-poppins font-medium text-[14px] text-white/60 leading-[1.85]">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });
  const [openItems, setOpenItems] = useState<Record<string, number | null>>({});

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = String(categoryIndex);
    setOpenItems(prev => ({
      ...prev,
      [key]: prev[key] === itemIndex ? null : itemIndex,
    }));
  };

  const categories: FAQCategory[] = [
    {
      title: "About Manan Vasa",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        </svg>
      ),
      items: [
        {
          question: "Who exactly is Manan Vasa and what does he do?",
          answer: "Manan Vasa is a Business Transformation Architect — someone who gets inside a business and stays until it runs without the founder. He is not a speaker, coach, consultant, advisor or virtual CFO. He is a builder. For 21 years he has worked inside 200+ industries, with 1,500+ founders, implementing 5,100+ projects — not from stages, not through reports, but inside the business, week after week, until the results are real."
        },
        {
          question: "What is Manan's professional background and education?",
          answer: "Manan is a Chartered Accountant — which gives him the ability to read any business's financial truth immediately. He holds advanced degrees from IIM Calcutta (Sales and Marketing) and IIM Kozhikode (Project Management), and is a CFA Level 3 Candidate from the USA. He trained for over a decade in ontology and phenomenology under Werner Erhard and Dr Michael Jensen of Harvard Business School. He founded Altus Corp at the age of 24."
        },
        {
          question: "What is Manan's personal philosophy behind his work?",
          answer: "\"What have we lived, if we did not make a difference in the world? The purpose of my life is to make people live fully and freely.\" His core philosophy is #NoGyaanOnlyGain — if knowledge does not produce a tangible, measurable change in how someone operates, it has no value. He refuses to take money for knowledge that people cannot use."
        },
        {
          question: "What made Manan stop doing conventional training and build something different?",
          answer: "After years of filling rooms and watching founders walk out inspired and return to the same Monday, he heard a phrase that stopped him: \"I know where I am stuck. I am still stuck.\" He had heard it from hundreds of people. He asked himself whether he had actually done his job. The answer was no. He stopped, took a sabbatical, and came back with one rule: he would not leave until the work was done."
        },
        {
          question: "What is the TFCR Model© and why does it matter?",
          answer: "The TFCR Model© is Manan's proprietary framework — the distilled result of over a decade of working with thousands of individuals and businesses. It stands for Time, Focus, Clarity and Reality. The model proves that when a person develops a specific relationship with these four things as habits, any result can be produced in a time-bound manner, repeatedly. Like gravity, it applies to everyone — regardless of industry, turnover or experience."
        },
        {
          question: "What is Altus Corp and what does it stand for?",
          answer: "Altus Corp is the firm Manan founded at age 24 — now 21 years old. Its purpose: \"We are the SPACE in which ideas and intentions become New Tangible Realities.\" It operates from Sacred Space in Goregaon East, Mumbai, on nine values including Growth, Persistence, Commitment, Excellence and Humility — and five principles: Truth, Honesty, Integrity, Transparency and Full Communication."
        },
        {
          question: "What is Manan's connection to Harvard Business School?",
          answer: "Manan trained for over a decade under the transformational frameworks of Werner Erhard and Dr. Michael Jensen of Harvard Business School — an ontological, phenomenological approach to leadership. He was subsequently appointed the Former Global Brand Ambassador of \"Being a Leader and the Effective Exercise of Leadership\" — endorsed by the Deans of Harvard Business School and Harvard College."
        },
        {
          question: "How is Manan different from other business growth experts in India?",
          answer: "Most experts advise and exit. Manan enters and stays. 94% of business owners say their real challenge is not knowledge — it is implementation. He is the only person in India running a closed implementation cohort where one dedicated Implementer works inside your specific business — maximum 20 founders, no exceptions, ever. He does not motivate. He builds systems, forms habits and enforces discipline until the results are permanent and in writing."
        }
      ]
    },
    {
      title: "About His Work & Approach",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      items: [
        {
          question: "How is this different from a business coach or consultant?",
          answer: "A coach asks questions and helps you find answers. A consultant hands over a report and leaves. Neither builds anything inside your business. Manan assigns a dedicated Implementer who comes into your business every week, builds the systems, enforces the discipline and does not leave until the transformation is real. The distinction is not a matter of degree — it is a matter of kind."
        },
        {
          question: "What does \"he stays until it is done\" actually mean?",
          answer: "It means the engagement does not end at a calendar date. You may repeat the programme at no additional cost until you give written confirmation that you have recovered your investment. The only condition — no break between batches. Continuity of habit formation is non-negotiable. This is not a marketing claim. It is a commitment built into every engagement. He has operated this way for 21 years."
        },
        {
          question: "Why does Manan never work with more than 20 founders at a time?",
          answer: "Customised implementation is structurally impossible in a large group. It cannot happen when an implementer does not know your name, your team, your numbers or your specific structural problems. Depth requires proximity. This rule has not changed in 21 years. It will not change."
        },
        {
          question: "What industries has Manan worked across?",
          answer: "200+ industries — Manufacturing, Trading, Exports, Jewellery, Logistics, Wood and Décor, Healthcare, Education, Real Estate, Technology, Retail Brands, D2C, B2B Services, Professionals, Start-Ups, Freelancers, MSME and SME, Government projects, Family Businesses, Social Enterprises, Not for Profit and Solopreneurs. Every engagement is customised from scratch. There is no generic playbook."
        },
        {
          question: "Can I speak to a past participant before applying?",
          answer: "Yes. During your Cohort Conversation we will connect you with a past participant from a similar industry and turnover range. We have nothing to hide and everything to demonstrate. You can also read 100+ named LinkedIn recommendations and 100+ Google ratings. Every name is real. Every number is documented."
        }
      ]
    },
    {
      title: "Is This Right for Me?",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      items: [
        {
          question: "I am not sure if I am ready. How do I know?",
          answer: "Apply for a Cohort Conversation. Manan and his team will evaluate your business, your readiness and your gaps — honestly. If you are not ready, they will tell you directly — and tell you what would need to change. You will leave knowing exactly where your business stands structurally, regardless of whether you join."
        },
        {
          question: "What if I am not from Mumbai?",
          answer: "The programme works entirely remotely for founders outside Mumbai. Group sessions are on Zoom, all sessions are recorded, and your dedicated Implementer works with you weekly on Zoom or Google Meet. Nothing stops because of geography."
        },
        {
          question: "My business is a family business with succession challenges. Can Manan help?",
          answer: "Yes — and this is one of the most sensitive and consequential engagements Manan undertakes. Succession planning requires navigating generational transitions, role clarity, authority structures and relationship dynamics between founders and next-generation leaders simultaneously. Call Manan directly on +91 80970 10410 to discuss your specific situation."
        },
        {
          question: "I have attended programmes before and they did not work. Why will this?",
          answer: "Because in every other programme, implementation was left to you — your willpower, your follow-through, your discipline after the event ended. Here, your Implementer is inside your business every week. The programme does not end until habits are formed and results are visible. There is no \"on your own.\" That is the entire design."
        }
      ]
    }
  ];

  return (
    <section ref={ref} id="faq" className="bg-[#0A0A0A] py-20 px-6 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(204,0,0,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="text-[11px] text-[#CC0000] tracking-widest uppercase font-poppins font-bold mb-6">
            BEFORE YOU APPLY
          </div>

          <h2 className="font-poppins font-bold text-[40px] md:text-[52px] text-white leading-[1.1] tracking-tight mb-8">
            Real questions.<br />
            Direct answers.
          </h2>

          <p className="font-poppins font-medium text-[15px] text-white/40 leading-relaxed max-w-xl">
            Everything you need to know before you decide. If your question is not here, call Manan directly on{' '}
            <span className="text-[#CC0000] font-bold">+91 80970 10410</span>. He answers.
          </p>
        </motion.div>

        {/* ── FAQ CATEGORIES ── */}
        <div className="space-y-12">
          {categories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.1 + catIndex * 0.15 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full border border-[#CC0000]/40 flex items-center justify-center text-[#CC0000]">
                  {category.icon}
                </div>
                <h3 className="font-poppins font-bold text-[18px] text-white tracking-tight">
                  {category.title}
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-[#CC0000]/20 to-transparent" />
              </div>

              {/* Accordion */}
              <div className="border border-[#1A1A1A] rounded-sm overflow-hidden">
                {category.items.map((item, itemIndex) => (
                  <AccordionItem
                    key={itemIndex}
                    item={item}
                    index={itemIndex}
                    isOpen={openItems[String(catIndex)] === itemIndex}
                    onToggle={() => toggleItem(catIndex, itemIndex)}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── BOTTOM CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 pt-12 border-t border-[#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <p className="font-poppins font-bold text-[16px] text-white">
              Still have a question?
            </p>
            <p className="font-poppins font-medium text-[13px] text-white/40 mt-1">
              Call Manan directly. No gatekeepers. No forms.
            </p>
          </div>
          <a
            href="tel:+918097010410"
            className="inline-flex items-center gap-3 bg-[#CC0000] text-white font-poppins font-bold text-[13px] tracking-widest uppercase px-8 py-4 hover:bg-[#AA0000] transition-colors cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +91 80970 10410
          </a>
        </motion.div>
      </div>
    </section>
  );
}
