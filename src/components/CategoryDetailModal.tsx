import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import type { ProductCategory, ProductCategoryId } from '../data/brand';

interface CategoryDetailModalProps {
  category: ProductCategory | null;
  onClose: () => void;
  onNotifyCategory: (categoryId: ProductCategoryId) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CategoryDetailModal({
  category,
  onClose,
  onNotifyCategory,
}: CategoryDetailModalProps) {
  useEffect(() => {
    if (!category) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [category, onClose]);

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-forest/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="bg-paper text-ink border border-forest/15 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 sm:px-8 py-5 border-b border-forest/12 flex items-center justify-between gap-4">
              <div className="text-xs text-ink-muted numeral-lining">
                <span>{category.indexLabel}</span>
                <span aria-hidden="true"> &middot; </span>
                <span>{category.tag}</span>
                <span aria-hidden="true"> &middot; </span>
                <span>{category.stage}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${category.title} standard details`}
                className="w-10 h-10 inline-flex items-center justify-center text-ink-mid hover:text-ink border border-forest/12 hover:bg-ivory transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="category-modal-title"
                  className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-3"
                >
                  {category.title}
                </h3>
                <p className="text-sm sm:text-base font-normal leading-relaxed text-ink-mid">
                  {category.formulationPhilosophy}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-forest/12">
                <div className="sm:pr-4">
                  <h4 className="text-xs font-semibold tracking-wide text-ink mb-3">
                    What We Never Include
                  </h4>
                  <ul className="space-y-2.5 text-sm font-normal text-ink-mid">
                    {category.neverIncluded.map((exclusion) => (
                      <li key={exclusion} className="flex items-start gap-2.5">
                        <span className="text-saffron font-medium shrink-0" aria-hidden="true">
                          &times;
                        </span>
                        <span>{exclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:pl-6 sm:border-l sm:border-forest/12 flex flex-col justify-between">
                  <div>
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
                  <p className="text-xs text-ink-muted mt-5 pt-3 border-t border-forest/10">
                    {category.audienceNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-forest/12">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-medium text-ink-mid hover:text-ink border border-forest/15 hover:bg-ivory transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => onNotifyCategory(category.id)}
                  className="px-6 py-2.5 text-sm font-medium bg-forest text-ivory hover:bg-forest-mid transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                >
                  Request Updates for {category.title}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
