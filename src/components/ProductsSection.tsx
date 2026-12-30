import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductCategoryId,
} from '../data/brand';
import { filterCategories, type CategoryFilter } from '../utils/inquiry';
import { BrandMark } from './BrandMark';

interface ProductsSectionProps {
  onInspectCategory: (category: ProductCategory) => void;
  onSelectForInquiry: (categoryId: ProductCategoryId) => void;
}

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'food-products', label: 'Food' },
  { id: 'pet-nutrition', label: 'Pet Nutrition' },
  { id: 'health-supplements', label: 'Supplements' },
  { id: 'consumer-products', label: 'Everyday Goods' },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProductsSection({
  onInspectCategory,
  onSelectForInquiry,
}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleCategories = filterCategories(PRODUCT_CATEGORIES, activeFilter);
  const isSingleView = visibleCategories.length === 1;

  return (
    <section
      id="products"
      className="scroll-mt-20 bg-ivory text-ink py-20 lg:py-28 border-b border-forest/10"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        {/* Header & Sliding Underline Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 mb-12 border-b border-forest/12">
          <div className="max-w-lg">
            <p className="text-xs font-medium tracking-wider text-saffron mb-3">
              What We&apos;re Building
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.12] text-ink">
              Four categories in <em className="italic text-forest-mid">development.</em>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter product categories"
            className="flex items-center gap-6 overflow-x-auto max-w-full pb-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-forest' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-category-underline"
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
          {!isSingleView ? (
            <motion.div
              key="all-grid"
              data-testid="products-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
            >
              {visibleCategories.map((category) => {
                const hasFailed = Boolean(failedImages[category.id]);
                return (
                  <article
                    key={category.id}
                    className="group flex flex-col justify-between"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onInspectCategory(category)}
                        aria-label={`Inspect formulation standard for ${category.title}`}
                        className="block w-full aspect-[4/5] bg-forest-elevated overflow-hidden mb-5 cursor-pointer text-left"
                      >
                        {!hasFailed ? (
                          <img
                            src={category.image}
                            alt={category.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [category.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-forest to-forest-elevated text-ivory">
                            <BrandMark size={44} variant="gold" className="mb-3 opacity-80" />
                            <span className="font-serif text-xl">{category.title}</span>
                          </div>
                        )}
                      </button>

                      <div className="flex items-center gap-2 text-xs text-ink-muted numeral-lining mb-2.5">
                        <span className="font-medium text-saffron">
                          {category.indexLabel}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{category.tag}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{category.stage}</span>
                      </div>

                      <h3 className="font-serif text-[1.65rem] font-normal text-ink mb-2">
                        {category.title}
                      </h3>

                      <p className="text-sm font-normal leading-[1.65] text-ink-mid mb-5">
                        {category.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-forest/12 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectCategory(category)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:text-saffron transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Standard</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectForInquiry(category.id)}
                        className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Notify Me
                      </button>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={visibleCategories[0].id}
              data-testid="products-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            >
              {visibleCategories.map((category) => {
                const hasFailed = Boolean(failedImages[category.id]);
                return (
                  <article
                    key={category.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
                  >
                    <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[460px] bg-forest-elevated overflow-hidden">
                      {!hasFailed ? (
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [category.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-forest to-forest-elevated text-ivory">
                          <BrandMark size={48} variant="gold" className="mb-3 opacity-80" />
                          <span className="font-serif text-xl">{category.title}</span>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between py-2">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-ink-muted numeral-lining mb-3">
                          <span className="font-medium text-saffron">
                            {category.indexLabel}
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{category.tag}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{category.stage}</span>
                        </div>

                        <h3 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-4">
                          {category.title}
                        </h3>

                        <p className="text-base font-normal leading-[1.7] text-ink-mid max-w-2xl mb-8">
                          {category.formulationPhilosophy}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-forest/12">
                          <div>
                            <h4 className="text-xs font-semibold tracking-wide text-ink mb-3">
                              What We Never Include
                            </h4>
                            <ul className="space-y-2.5 text-sm font-normal text-ink-mid">
                              {category.neverIncluded.map((exclusion) => (
                                <li key={exclusion} className="flex items-start gap-2.5">
                                  <span
                                    className="text-saffron font-medium shrink-0"
                                    aria-hidden="true"
                                  >
                                    &times;
                                  </span>
                                  <span>{exclusion}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="sm:pl-6 sm:border-l sm:border-forest/12">
                            <h4 className="text-xs font-semibold tracking-wide text-ink mb-3">
                              Planned Supply Formats
                            </h4>
                            <ul className="space-y-2.5 text-sm font-normal text-ink-mid">
                              {category.formats.map((format) => (
                                <li key={format} className="flex items-start gap-2.5">
                                  <Check className="w-4 h-4 text-forest-mid mt-0.5 shrink-0" />
                                  <span>{format}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-forest/12 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-xs text-ink-muted">{category.audienceNote}</p>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => onInspectCategory(category)}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-ink border border-forest/20 hover:bg-paper transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>Full Spec</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectForInquiry(category.id)}
                            className="px-6 py-2.5 text-sm font-medium bg-forest text-ivory hover:bg-forest-mid transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                          >
                            Request Updates
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
