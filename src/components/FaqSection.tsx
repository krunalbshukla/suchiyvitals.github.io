import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/brand';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-linen text-ink py-20 lg:py-28 border-b border-forest/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wider text-saffron mb-3">
              Frequently Asked
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.12] text-ink mb-4">
              Plain answers, <em className="italic text-forest-mid">before launch.</em>
            </h2>
            <p className="text-[0.95rem] font-normal leading-[1.68] text-ink-mid">
              Everything households and retail buyers ask before joining our waitlist
              or opening a wholesale conversation.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-forest/15 border-t border-b border-forest/15">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-6 text-left flex items-center justify-between gap-6 cursor-pointer group"
                  >
                    <span className="font-serif text-xl sm:text-[1.45rem] font-medium text-ink group-hover:text-forest-mid transition-colors">
                      {item.question}
                    </span>
                    <span className="w-8 h-8 shrink-0 inline-flex items-center justify-center text-saffron">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 text-[0.95rem] font-normal leading-[1.72] text-ink-mid max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
