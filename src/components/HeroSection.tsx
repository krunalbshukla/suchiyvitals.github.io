import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { BrandMark } from './BrandMark';

interface HeroSectionProps {
  onJoinWaitlist: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({ onJoinWaitlist }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative bg-forest text-ivory overflow-hidden lg:min-h-[86svh] flex items-stretch"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Crisp Editorial Proposition */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 lg:pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] lg:pr-14 pt-24 pb-10 lg:pt-32 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <p className="text-xs sm:text-[0.8rem] tracking-wide text-saffron-bright mb-5 lg:mb-6">
              Clean-Label Consumer Essentials &middot; B2C &amp; B2B
            </p>

            <h1 className="font-serif text-[2.7rem] sm:text-6xl lg:text-[4.55rem] font-normal leading-[1.03] tracking-[-0.015em] text-ivory mb-6 lg:mb-7">
              <span className="block">Pure products.</span>
              <span className="block italic text-saffron-bright">Honest values.</span>
              <span className="block">Essential living.</span>
            </h1>

            <div className="flex items-center gap-3.5 mb-6">
              <span className="w-7 h-px bg-saffron" aria-hidden="true" />
              <span className="font-serif italic text-lg sm:text-xl text-ivory/90">
                {BRAND_INFO.slogan}
              </span>
            </div>

            <p className="text-[0.95rem] sm:text-[1.03rem] font-normal leading-[1.68] text-ivory/82 max-w-[30rem] mb-8 lg:mb-10">
              Clean, sustainable, and transparently priced food, pet nutrition,
              supplements, and household essentials — built without shortcuts or
              hidden agendas.
            </p>

            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              <button
                type="button"
                onClick={onJoinWaitlist}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium bg-ivory text-forest hover:bg-saffron-bright transition-colors rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Join Launch Waitlist
              </button>

              <a
                href="#products"
                className="inline-flex items-center gap-2 text-sm font-medium text-ivory/90 hover:text-saffron-bright py-2 transition-colors whitespace-nowrap shrink-0 group"
              >
                <span>Explore Categories</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Full-Bleed Borderless Unlabelled Photography */}
        <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[420px] lg:min-h-full overflow-hidden bg-forest-elevated">
          {!imageError ? (
            <motion.img
              style={{ y: imageY }}
              src={BRAND_INFO.heroImage}
              alt={BRAND_INFO.heroImageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="absolute inset-0 w-full h-[108%] -top-[4%] object-cover object-[72%_center]"
            />
          ) : (
            <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-10 bg-gradient-to-br from-forest-elevated to-forest text-center">
              <BrandMark size={64} variant="gold" className="mb-4 opacity-85" />
              <p className="font-serif text-2xl text-ivory">{BRAND_INFO.legalName}</p>
              <p className="text-sm text-ivory/75 mt-1">{BRAND_INFO.slogan}</p>
            </div>
          )}
          {/* Subtle edge feather on desktop so photography meets dark forest seamlessly */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-forest/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest/40 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
