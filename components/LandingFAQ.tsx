import React, { useState } from 'react';
import { FAQItem, FAQJsonLd } from './JsonLd';

interface LandingFAQProps {
  items: FAQItem[];
  heading?: string;
  kicker?: string;
  bgClass?: string;
}

const LandingFAQ: React.FC<LandingFAQProps> = ({
  items,
  heading = 'Preguntas frecuentes',
  kicker = '// Consultas habituales',
  bgClass = 'bg-[#071828]',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (items.length === 0) return null;

  return (
    <section className={`py-24 ${bgClass} border-t border-white/5 relative overflow-hidden`}>
      <FAQJsonLd items={items} />
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="mb-14 text-center">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="h-px w-12 bg-white/10"></div>
            <p className="text-accent font-mono text-sm tracking-widest uppercase">{kicker}</p>
            <div className="h-px w-12 bg-white/10"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">
            {heading}
          </h2>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden transition-colors hover:border-accent/40"
              >
                <h3 className="text-base md:text-lg font-bold text-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`material-symbols-outlined text-accent flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="px-6 pb-6 pt-1 border-t border-white/5">
                    <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LandingFAQ;
