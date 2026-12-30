import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Printer, X } from 'lucide-react';
import { BRAND_INFO, PRODUCT_CATEGORIES } from '../data/brand';
import { BrandMark } from './BrandMark';

interface PartnershipBriefModalProps {
  open: boolean;
  onClose: () => void;
  onStartInquiry: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PartnershipBriefModal({
  open,
  onClose,
  onStartInquiry,
}: PartnershipBriefModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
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
            <div className="px-6 sm:px-8 py-5 border-b border-forest/12 flex items-center justify-between gap-4 print:hidden">
              <span className="text-xs font-medium text-ink-muted">
                B2B Partnership Brief &middot; Pre-Launch Overview
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close partnership brief"
                className="w-10 h-10 inline-flex items-center justify-center text-ink-mid hover:text-ink border border-forest/12 hover:bg-ivory transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-9 space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-forest/12">
                <div>
                  <h3
                    id="brief-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-normal text-ink"
                  >
                    {BRAND_INFO.legalName}
                  </h3>
                  <p className="font-serif italic text-lg text-saffron mt-1">
                    {BRAND_INFO.slogan}
                  </p>
                </div>
                <BrandMark size={36} variant="dark" className="shrink-0 opacity-85" />
              </div>

              <p className="text-sm sm:text-[0.95rem] font-normal leading-relaxed text-ink-mid">
                Clean-label, transparently formulated consumer essentials across four
                product lines — built for specialty grocers, pet boutiques, wellness
                pharmacies, distributors, and institutional buyers seeking honest
                inventory and fair margins.
              </p>

              <div className="pt-2">
                <h4 className="text-xs font-semibold tracking-wide text-ink mb-3">
                  Four Categories in Formulation
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-forest/12 py-4">
                  {PRODUCT_CATEGORIES.map((category) => (
                    <div key={category.id}>
                      <p className="text-sm font-semibold text-ink">
                        <span className="numeral-lining text-saffron mr-1.5">
                          {category.indexLabel}.
                        </span>
                        {category.title}
                      </p>
                      <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                        {category.formats.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-ink mb-3">
                  Partner Standards
                </h4>
                <ul className="space-y-2 text-sm text-ink-mid">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-forest-mid mt-0.5 shrink-0" />
                    <span>Plain-English labels with zero hidden proprietary blends</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-forest-mid mt-0.5 shrink-0" />
                    <span>Straightforward wholesale pricing and low-waste packaging formats</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-forest-mid mt-0.5 shrink-0" />
                    <span>First-batch sample kit coordination for qualified retail buyers</span>
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-forest/12 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
                <span>
                  Direct Contact: <strong className="text-ink">{BRAND_INFO.email}</strong>
                  {' '}&middot; {BRAND_INFO.domain}
                </span>
                <div className="flex items-center gap-3 print:hidden">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-ink border border-forest/20 hover:bg-ivory transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={onStartInquiry}
                    className="px-5 py-2.5 text-sm font-medium bg-forest text-ivory hover:bg-forest-mid transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    Start B2B Inquiry
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
