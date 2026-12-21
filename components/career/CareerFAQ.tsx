"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, MessageSquare } from 'lucide-react';

export default function CareerFAQ() {
  const faqs = [
    {
      question: 'What does the hiring process at Techomax look like?',
      answer:
        'Our hiring workflow consists of 4 transparent steps: application review within 48 hours, a friendly 30-minute introductory screening call, an interactive technical architecture discussion (no whiteboarding puzzles), and a prompt offer discussion with our talent team.',
    },
    {
      question: 'Does Techomax support remote or hybrid work arrangements?',
      answer:
        'Yes! We offer flexible hybrid work schedules from our Golden Square headquarters in Bharuch, as well as fully remote options for eligible engineering, AI, and design roles across India.',
    },
    {
      question: 'What kind of learning and professional development support is provided?',
      answer:
        'We provide 100% company-funded technical certifications (AWS, Google Cloud, Laravel, Python), an annual learning stipend for books and conferences, and weekly internal engineering guilds where teams exchange architectural insights.',
    },
    {
      question: 'How are performance and salary reviews structured?',
      answer:
        'We conduct transparent, merit-based performance and compensation reviews bi-annually. Career progression ladders are clearly documented so you always know what milestones and responsibilities lead to promotion.',
    },
    {
      question: 'Can I apply if I do not see an open position matching my exact skill set?',
      answer:
        'Absolutely! We are always looking for passionate engineers, designers, and innovators. You can submit a spontaneous application to info@techomaxsolution.com and our talent team will reach out when a matching role opens up.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-spacing bg-slate-50 font-sans relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1000px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="section-title mb-5">
            Everything You Need to Know About <span className="text-blue-gradient">Joining Us</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Have questions about our culture, remote work, or interview timeline? Find quick answers below or get in touch with our talent team.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 border ${
                  isOpen
                    ? 'border-blue-600/40 shadow-[0_16px_40px_rgba(47,107,255,0.12)] bg-white'
                    : 'border-slate-800/10 hover:border-blue-600/25 bg-white/90'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 sm:px-8 py-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-slate-800 font-heading">
                    {faq.question}
                  </span>

                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isOpen
                        ? 'bg-blue-gradient text-white'
                        : 'bg-slate-50 text-slate-800 hover:bg-slate-100 hover:text-blue-600'
                    }`}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base text-slate-500 leading-relaxed border-t border-slate-800/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Have more questions pill */}
        <div className="mt-12 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white border border-slate-800/10 shadow-sm text-xs sm:text-sm text-slate-500">
            <HelpCircle size={16} className="text-blue-600" />
            <span>Still have questions about our team?</span>
            <a
              href="mailto:info@techomaxsolution.com"
              className="text-blue-600 font-semibold underline hover:text-slate-800 transition-colors"
            >
              Email our talent team
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
