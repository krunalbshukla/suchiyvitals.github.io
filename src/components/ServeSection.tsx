import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, FileText } from 'lucide-react';
import {
  AUDIENCE_SEGMENTS,
  type AudienceSegment,
  type AudienceSegmentId,
} from '../data/brand';

interface ServeSectionProps {
  onSelectAudience: (segment: AudienceSegment) => void;
  onOpenBrief: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ServeSection({ onSelectAudience, onOpenBrief }: ServeSectionProps) {
  const [selectedId, setSelectedId] = useState<AudienceSegmentId>('b2c');

  const activeSegment =
    AUDIENCE_SEGMENTS.find((segment) => segment.id === selectedId) ?? AUDIENCE_SEGMENTS[0];

  return (
    <section
      id="serve"
      className="scroll-mt-20 bg-paper text-ink py-20 lg:py-28 border-b border-forest/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Intro + Hairline Segment Tabs */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-saffron mb-3">
              Who We Serve
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.12] text-ink mb-5">
              From households to <em className="italic text-forest-mid">businesses.</em>
            </h2>
            <p className="text-[0.95rem] font-normal leading-[1.68] text-ink-mid mb-8 max-w-md">
              We serve families looking for trustworthy daily essentials and
              commercial partners seeking an accountable, clean-label supplier.
            </p>

            <div
              role="group"
              aria-label="Select customer or partner profile"
              className="divide-y divide-forest/12 border-t border-b border-forest/12"
            >
              {AUDIENCE_SEGMENTS.map((segment, index) => {
                const isActive = segment.id === activeSegment.id;
                return (
                  <button
                    key={segment.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(segment.id)}
                    className={`relative w-full text-left py-4 sm:py-5 pr-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isActive ? 'text-forest' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-serve-indicator"
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="absolute left-0 top-3 bottom-3 w-[2px] bg-saffron"
                      />
                    )}
                    <div className={isActive ? 'pl-4 transition-all' : 'pl-0 transition-all'}>
                      <span
                        className={`text-xs numeral-lining block mb-0.5 ${
                          isActive ? 'text-saffron font-medium' : 'text-ink-muted'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="font-serif text-xl sm:text-[1.4rem] font-medium">
                        {segment.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-saffron translate-x-0.5' : 'text-ink-muted/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Open Editorial Detail Panel */}
          <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-forest/12 py-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              >
                <p className="text-xs font-medium text-saffron mb-2.5">
                  {activeSegment.subtitle}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-4">
                  {activeSegment.title}
                </h3>
                <p className="text-base font-normal leading-[1.7] text-ink-mid max-w-2xl mb-8">
                  {activeSegment.description}
                </p>

                <div className="pt-6 border-t border-forest/12 mb-9">
                  <h4 className="text-xs font-semibold tracking-wide text-ink mb-4">
                    What You Can Expect
                  </h4>
                  <ul className="space-y-3.5">
                    {activeSegment.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.95rem] font-normal text-ink-mid"
                      >
                        <Check className="w-4 h-4 text-forest-mid mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectAudience(activeSegment)}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-forest text-ivory hover:bg-forest-mid transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    <span>{activeSegment.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {activeSegment.inquiryMode === 'b2b' && (
                    <button
                      type="button"
                      onClick={onOpenBrief}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-ink border border-forest/20 hover:bg-ivory transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 text-saffron" />
                      <span>View Partnership Brief</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
