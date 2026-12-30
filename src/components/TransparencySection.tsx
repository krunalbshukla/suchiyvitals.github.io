import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND_INFO,
  TRANSPARENCY_EXAMPLES,
  type ProductCategoryId,
} from '../data/brand';
import { calculateCostTotal } from '../utils/inquiry';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const BAR_COLORS = [
  'bg-forest',
  'bg-forest-mid',
  'bg-saffron',
  'bg-brass/75',
  'bg-ink-muted/65',
] as const;

export function TransparencySection() {
  const [selectedId, setSelectedId] = useState<ProductCategoryId>('food-products');
  const [interludeError, setInterludeError] = useState(false);

  const activeExample =
    TRANSPARENCY_EXAMPLES.find((item) => item.id === selectedId) ??
    TRANSPARENCY_EXAMPLES[0];

  const totalPercent = calculateCostTotal(activeExample.costBreakdown);

  return (
    <section id="transparency" className="scroll-mt-20">
      {/* Full-Bleed Editorial Ingredient Interlude */}
      <div className="relative min-h-[340px] sm:min-h-[420px] flex items-center bg-forest overflow-hidden">
        {!interludeError && (
          <img
            src={BRAND_INFO.interludeImage}
            alt={BRAND_INFO.interludeImageAlt}
            referrerPolicy="no-referrer"
            onError={() => setInterludeError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest/88 via-forest/65 to-forest/55"
        />
        <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-10 py-20 text-center">
          <p className="text-xs font-medium tracking-wider text-saffron-bright mb-4">
            Our Formulation Rule
          </p>
          <blockquote className="font-serif italic text-3xl sm:text-4xl lg:text-[3.2rem] font-normal leading-[1.16] text-ivory max-w-4xl mx-auto text-balance">
            &ldquo;If an ingredient does not earn its place in the formula, it does
            not belong on the shelf.&rdquo;
          </blockquote>
        </div>
      </div>

      {/* Interactive Honest Pack & Cost Breakdown Preview */}
      <div className="bg-linen text-ink py-20 lg:py-28 border-b border-forest/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 mb-12 border-b border-forest/12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wider text-saffron mb-3">
                Inside an Honest Pack
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.12] text-ink mb-3">
                What <em className="italic text-forest-mid">transparency</em> looks like.
              </h2>
              <p className="text-[0.95rem] font-normal leading-relaxed text-ink-mid">
                Instead of vague wellness slogans, here is the label structure and
                illustrative target cost split guiding every category we formulate.
              </p>
            </div>

            <div
              role="group"
              aria-label="Select sample label category"
              className="flex items-center gap-6 overflow-x-auto max-w-full pb-1"
            >
              {TRANSPARENCY_EXAMPLES.map((example) => {
                const isActive = example.id === activeExample.id;
                return (
                  <button
                    key={example.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(example.id)}
                    className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-forest' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {example.label}
                    {isActive && (
                      <motion.span
                        layoutId="active-transparency-underline"
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-saffron"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeExample.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
            >
              {/* Left: Plain-Language Label Disclosure */}
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-ink-muted mb-2">
                  {activeExample.formatLine}
                </p>
                <h3 className="font-serif text-3xl font-normal text-ink mb-6">
                  {activeExample.packTitle}
                </h3>

                <dl className="divide-y divide-forest/15 border-t border-b border-forest/15">
                  {activeExample.sampleInputs.map((input) => (
                    <div key={input.name} className="py-4">
                      <dt className="text-sm font-semibold text-ink mb-0.5">
                        {input.name}
                      </dt>
                      <dd className="text-sm font-normal text-ink-mid">
                        {input.role}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-xs font-medium text-forest-mid">
                  Planned check: {activeExample.verificationStandard}
                </p>
              </div>

              {/* Right: Illustrative Target Cost Allocation */}
              <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-forest/12">
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                    Target Cost Structure
                  </h3>
                  <span className="text-xs numeral-lining font-medium text-ink-muted">
                    {totalPercent}% allocated
                  </span>
                </div>

                {/* Stacked Proportional Bar */}
                <div
                  aria-hidden="true"
                  className="w-full h-4 flex overflow-hidden mb-8 bg-ivory-deep"
                >
                  {activeExample.costBreakdown.map((slice, idx) => (
                    <motion.div
                      key={slice.label}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.05,
                        ease: EASE_OUT_EXPO,
                      }}
                      style={{
                        width: `${slice.percent}%`,
                        transformOrigin: 'left',
                      }}
                      className={`${BAR_COLORS[idx % BAR_COLORS.length]} h-full`}
                    />
                  ))}
                </div>

                <ul className="divide-y divide-forest/12 border-t border-b border-forest/12">
                  {activeExample.costBreakdown.map((slice, idx) => (
                    <li
                      key={slice.label}
                      className="py-3.5 flex items-baseline justify-between gap-6"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-2.5 h-2.5 shrink-0 ${
                            BAR_COLORS[idx % BAR_COLORS.length]
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink">
                            {slice.label}
                          </p>
                          <p className="text-xs text-ink-muted">{slice.note}</p>
                        </div>
                      </div>
                      <span className="font-serif numeral-lining text-xl font-medium text-ink shrink-0">
                        {slice.percent}%
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs text-ink-muted leading-relaxed">
                  Illustrative pre-launch target allocation showing how we keep
                  margins modest and prioritise ingredient quality. Exact per-pack
                  disclosures will accompany commercial releases.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
