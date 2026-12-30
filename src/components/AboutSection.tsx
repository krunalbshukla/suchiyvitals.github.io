import { motion } from 'motion/react';
import { BRAND_INFO, BRAND_PILLARS } from '../data/brand';
import { BrandMark } from './BrandMark';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-paper text-ink py-20 lg:py-28 border-b border-forest/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Narrative Left */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="text-xs font-medium tracking-wider text-saffron mb-3">
              Who We Are
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.12] text-ink mb-6">
              Built on <em className="italic text-forest-mid">transparency</em> and care.
            </h2>

            <div className="space-y-4 text-[0.98rem] font-normal leading-[1.72] text-ink-mid">
              <p>
                {BRAND_INFO.legalName} was founded with a single conviction — everyday
                essentials should earn genuine trust. In a marketplace crowded with
                marketing noise and half-truths, you deserve to know exactly what goes
                into every pack and why.
              </p>
              <p>
                Operating across food products, pet nutrition, health supplements, and
                curated household goods, we serve families and commercial partners
                under one uncompromised formulation standard.
              </p>
            </div>

            <div className="mt-9 pt-6 border-t border-forest/12 flex items-center gap-4">
              <BrandMark size={24} variant="dark" className="opacity-80" />
              <p className="text-xs font-medium text-ink-muted">
                {BRAND_INFO.legalName} &middot; {BRAND_INFO.slogan}
              </p>
            </div>
          </motion.div>

          {/* Consolidated 4 Pillars — Open Hairline Rules (Zero 4-Sided Boxes) */}
          <div className="lg:col-span-7 divide-y divide-forest/12 border-t border-b border-forest/12">
            {BRAND_PILLARS.map((pillar, index) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-serif numeral-lining text-2xl sm:text-[1.75rem] text-saffron font-medium">
                  {pillar.number}.
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-2xl sm:text-[1.65rem] font-medium text-ink mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[0.95rem] font-normal leading-[1.68] text-ink-mid max-w-xl">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
