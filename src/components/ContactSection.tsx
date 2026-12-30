import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Building2, Check, Copy, Mail, Send } from 'lucide-react';
import { BRAND_INFO, type AudienceSegmentId } from '../data/brand';
import {
  buildMailtoUrl,
  createInquiryRecord,
  formatInquirySummary,
  getAudienceLabel,
  getCategoryLabel,
  persistInquiryRecord,
  validateInquiryForm,
  type CategoryFilter,
  type InquiryMode,
  type SavedInquiryRecord,
  type ValidationErrors,
} from '../utils/inquiry';

interface ContactSectionProps {
  preferredMode: InquiryMode;
  preferredAudience: AudienceSegmentId;
  preferredCategory: CategoryFilter;
  presetVersion: number;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() || '';

export function ContactSection({
  preferredMode,
  preferredAudience,
  preferredCategory,
  presetVersion,
}: ContactSectionProps) {
  const [mode, setMode] = useState<InquiryMode>(preferredMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [cityRegion, setCityRegion] = useState('');
  const [volumeTier, setVolumeTier] = useState('Starter Retail Order');
  const [audienceType, setAudienceType] = useState<AudienceSegmentId>(preferredAudience);
  const [category, setCategory] = useState<CategoryFilter>(preferredCategory);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SavedInquiryRecord | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (presetVersion > 0) {
      setMode(preferredMode);
      setAudienceType(preferredAudience);
      setCategory(preferredCategory);
      setSubmittedRecord(null);
      setErrors({});
    }
  }, [preferredMode, preferredAudience, preferredCategory, presetVersion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard blocked in restricted browsers
    }
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) {
      return;
    }
    try {
      await navigator.clipboard.writeText(formatInquirySummary(submittedRecord));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formValues = {
      mode,
      fullName,
      email,
      organization,
      cityRegion,
      volumeTier,
      audienceType,
      category,
      message,
    };

    const nextErrors = validateInquiryForm(formValues);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    let deliveredRemotely = false;
    if (FORM_ENDPOINT) {
      setSubmitting(true);
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...formValues,
            subject: `${mode === 'b2b' ? 'B2B Inquiry' : 'Waitlist'} – ${fullName}`,
          }),
        });
        deliveredRemotely = response.ok;
      } catch {
        deliveredRemotely = false;
      } finally {
        setSubmitting(false);
      }
    }

    const record = createInquiryRecord(formValues, new Date(), deliveredRemotely);
    persistInquiryRecord(record);
    setSubmittedRecord(record);
    setErrors({});
    setFullName('');
    setEmail('');
    setOrganization('');
    setCityRegion('');
    setMessage('');
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-paper text-ink py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Correspondence */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-saffron mb-3">
              Get In Touch
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.12] text-ink mb-5">
              We&apos;d love to <em className="italic text-forest-mid">hear from you.</em>
            </h2>
            <p className="text-[0.95rem] font-normal leading-[1.7] text-ink-mid mb-10 max-w-md">
              Whether you are a household waiting for our first release, a retailer
              exploring stock, or an institutional buyer — reach out directly or use
              the inquiry form. We typically reply within two business days.
            </p>

            <div className="divide-y divide-forest/12 border-t border-b border-forest/12">
              <div className="py-6">
                <p className="text-xs font-medium text-ink-muted mb-2">Direct Email</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="inline-flex items-center gap-2 font-serif text-2xl text-forest hover:text-forest-mid border-b border-saffron pb-0.5 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-saffron" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy contact email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-forest/20 text-ink-mid hover:text-ink hover:bg-ivory transition-colors rounded-[2px] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-forest-mid" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-6">
                <p className="text-xs font-medium text-ink-muted mb-2">Corporate Desk</p>
                <p className="inline-flex items-center gap-2.5 text-sm font-normal text-ink-mid">
                  <Building2 className="w-4 h-4 text-saffron shrink-0" />
                  <span>
                    {BRAND_INFO.legalName} &middot; Consumer &amp; B2B Partnerships
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Static-Friendly Waitlist & B2B Form */}
          <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-forest/12">
            <div className="flex flex-wrap items-end justify-between gap-5 pb-6 mb-8 border-b border-forest/12">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                  Launch Waitlist &amp; B2B Inquiries
                </h3>
                <p className="text-xs text-ink-muted mt-1">
                  Choose a path below for tailored follow-up.
                </p>
              </div>

              <div
                role="group"
                aria-label="Inquiry mode"
                className="flex items-center gap-5"
              >
                <button
                  type="button"
                  aria-pressed={mode === 'waitlist'}
                  onClick={() => {
                    setMode('waitlist');
                    setErrors({});
                    setSubmittedRecord(null);
                  }}
                  className={`relative py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'waitlist' ? 'text-forest' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Early Access Waitlist
                  {mode === 'waitlist' && (
                    <motion.span
                      layoutId="active-inquiry-underline"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-saffron"
                    />
                  )}
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'b2b'}
                  onClick={() => {
                    setMode('b2b');
                    if (audienceType === 'b2c') {
                      setAudienceType('b2b');
                    }
                    setErrors({});
                    setSubmittedRecord(null);
                  }}
                  className={`relative py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'b2b' ? 'text-forest' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  B2B &amp; Bulk Inquiry
                  {mode === 'b2b' && (
                    <motion.span
                      layoutId="active-inquiry-underline"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-saffron"
                    />
                  )}
                </button>
              </div>
            </div>

            {submittedRecord ? (
              <div
                data-testid="inquiry-confirmation"
                className="bg-ivory p-7 sm:p-9 space-y-5"
              >
                <div className="flex items-center gap-2.5 text-forest-mid font-medium text-sm">
                  <Check className="w-5 h-5" />
                  <span className="numeral-lining">
                    {submittedRecord.deliveredRemotely
                      ? `Inquiry Sent · Ref ${submittedRecord.referenceId}`
                      : `Inquiry Prepared · Ref ${submittedRecord.referenceId}`}
                  </span>
                </div>

                <h4 className="font-serif text-3xl font-normal text-ink">
                  Thank you, {submittedRecord.fullName}.
                </h4>

                <p className="text-sm sm:text-[0.95rem] font-normal leading-relaxed text-ink-mid">
                  {submittedRecord.deliveredRemotely ? (
                    <>
                      We have received your{' '}
                      {submittedRecord.mode === 'b2b'
                        ? 'partnership inquiry'
                        : 'early-access request'}{' '}
                      for <strong>{getCategoryLabel(submittedRecord.category)}</strong> (
                      {getAudienceLabel(submittedRecord.audienceType)}). Expect a response
                      to <strong>{submittedRecord.email}</strong> within two business days.
                    </>
                  ) : (
                    <>
                      Your details for{' '}
                      <strong>{getCategoryLabel(submittedRecord.category)}</strong> (
                      {getAudienceLabel(submittedRecord.audienceType)}) are ready. Click
                      below to send your pre-filled email straight to{' '}
                      <strong>{BRAND_INFO.email}</strong>, or copy the summary.
                    </>
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoUrl(submittedRecord)}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-forest text-ivory hover:bg-forest-mid transition-colors rounded-[2px] whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open Email Draft</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium border border-forest/20 text-ink hover:bg-paper transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-4 h-4 text-forest-mid" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-3 text-sm font-medium text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-ink mb-1.5"
                    >
                      Full Name <span className="text-saffron">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aarav Patel"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full px-4 py-3 text-sm bg-transparent border-b border-forest/25 text-ink placeholder:text-ink-muted/60 focus:border-saffron outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs text-red-700 mt-1.5">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-ink mb-1.5"
                    >
                      Email Address <span className="text-saffron">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-3 text-sm bg-transparent border-b border-forest/25 text-ink placeholder:text-ink-muted/60 focus:border-saffron outline-none transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-red-700 mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {mode === 'b2b' ? (
                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Organization / Store Name <span className="text-saffron">*</span>
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. GreenLeaf Wholefoods"
                        aria-invalid={Boolean(errors.organization)}
                        className="w-full px-4 py-3 text-sm bg-transparent border-b border-forest/25 text-ink placeholder:text-ink-muted/60 focus:border-saffron outline-none transition-colors"
                      />
                      {errors.organization && (
                        <p role="alert" className="text-xs text-red-700 mt-1.5">
                          {errors.organization}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="inquiry-city"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        City / Region <span className="text-ink-muted font-normal">(Optional)</span>
                      </label>
                      <input
                        id="inquiry-city"
                        type="text"
                        value={cityRegion}
                        onChange={(e) => setCityRegion(e.target.value)}
                        placeholder="Where should we notify you?"
                        className="w-full px-4 py-3 text-sm bg-transparent border-b border-forest/25 text-ink placeholder:text-ink-muted/60 focus:border-saffron outline-none transition-colors"
                      />
                    </div>
                  )}

                  {mode === 'b2b' ? (
                    <div>
                      <label
                        htmlFor="inquiry-volume"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Estimated Order Volume
                      </label>
                      <select
                        id="inquiry-volume"
                        value={volumeTier}
                        onChange={(e) => setVolumeTier(e.target.value)}
                        className="w-full px-3 py-3 text-sm bg-paper border-b border-forest/25 text-ink focus:border-saffron outline-none transition-colors"
                      >
                        <option value="Sample Kit / Evaluation">Sample Kit / Evaluation</option>
                        <option value="Starter Retail Order">Starter Retail Order</option>
                        <option value="Regional Distribution">Regional Distribution</option>
                        <option value="Recurring Institutional Bulk">
                          Recurring Institutional Bulk
                        </option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="inquiry-category"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Category of Interest
                      </label>
                      <select
                        id="inquiry-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as CategoryFilter)}
                        className="w-full px-3 py-3 text-sm bg-paper border-b border-forest/25 text-ink focus:border-saffron outline-none transition-colors"
                      >
                        <option value="all">All Categories</option>
                        <option value="food-products">Food Products</option>
                        <option value="pet-nutrition">Pet Nutrition</option>
                        <option value="health-supplements">Health Supplements</option>
                        <option value="consumer-products">Consumer Products</option>
                      </select>
                    </div>
                  )}
                </div>

                {mode === 'b2b' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-audience"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Buyer Profile
                      </label>
                      <select
                        id="inquiry-audience"
                        value={audienceType}
                        onChange={(e) => setAudienceType(e.target.value as AudienceSegmentId)}
                        className="w-full px-3 py-3 text-sm bg-paper border-b border-forest/25 text-ink focus:border-saffron outline-none transition-colors"
                      >
                        <option value="b2b">Retailer / Distributor (B2B)</option>
                        <option value="institutional">Corporate / Institutional</option>
                        <option value="b2c">Individual Consumer (B2C)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-category"
                        className="block text-xs font-medium text-ink mb-1.5"
                      >
                        Category of Interest
                      </label>
                      <select
                        id="inquiry-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as CategoryFilter)}
                        className="w-full px-3 py-3 text-sm bg-paper border-b border-forest/25 text-ink focus:border-saffron outline-none transition-colors"
                      >
                        <option value="all">All Categories</option>
                        <option value="food-products">Food Products</option>
                        <option value="pet-nutrition">Pet Nutrition</option>
                        <option value="health-supplements">Health Supplements</option>
                        <option value="consumer-products">Consumer Products</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-medium text-ink mb-1.5"
                  >
                    {mode === 'b2b' ? (
                      <>
                        Partnership or Supply Requirements <span className="text-saffron">*</span>
                      </>
                    ) : (
                      'Optional Note or Question'
                    )}
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      mode === 'b2b'
                        ? 'Share your store count, region, or categories of interest...'
                        : 'Tell us which products matter most to your household...'
                    }
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 text-sm bg-transparent border-b border-forest/25 text-ink placeholder:text-ink-muted/60 focus:border-saffron outline-none resize-y transition-colors"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-red-700 mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-ink-muted">
                    No spam. Typical response within 2 business days.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-3.5 text-sm font-medium bg-forest text-ivory hover:bg-forest-mid disabled:opacity-60 transition-colors rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    {submitting
                      ? 'Sending...'
                      : mode === 'b2b'
                        ? 'Prepare B2B Inquiry'
                        : 'Join Launch Waitlist'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
