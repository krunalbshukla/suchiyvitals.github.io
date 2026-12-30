import type { AudienceSegmentId, ProductCategory, ProductCategoryId } from '../data/brand';
import { BRAND_INFO } from '../data/brand';

export type CategoryFilter = 'all' | ProductCategoryId;
export type InquiryMode = 'waitlist' | 'b2b';

export interface InquiryFormInput {
  mode: InquiryMode;
  fullName: string;
  email: string;
  organization: string;
  cityRegion: string;
  volumeTier: string;
  audienceType: AudienceSegmentId;
  category: CategoryFilter;
  message: string;
}

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  organization?: string;
  message?: string;
}

export interface SavedInquiryRecord {
  referenceId: string;
  mode: InquiryMode;
  fullName: string;
  email: string;
  organization: string;
  cityRegion: string;
  volumeTier: string;
  audienceType: AudienceSegmentId;
  category: CategoryFilter;
  message: string;
  submittedAt: string;
  deliveredRemotely: boolean;
}

const STORAGE_KEY = 'suchiy_vitals_inquiries_v2';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterCategories(
  categories: ProductCategory[],
  filter: CategoryFilter
): ProductCategory[] {
  if (filter === 'all') {
    return categories;
  }
  return categories.filter((item) => item.id === filter);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) {
    return false;
  }
  return EMAIL_PATTERN.test(trimmed);
}

export function validateInquiryForm(input: InquiryFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (input.mode === 'b2b' && !input.organization.trim()) {
    errors.organization = 'Organization or store name is required for B2B inquiries.';
  }

  if (input.mode === 'b2b' && input.message.trim().length < 10) {
    errors.message = 'Please share brief details about your inquiry (at least 10 characters).';
  }

  return errors;
}

export function createInquiryRecord(
  input: InquiryFormInput,
  now: Date = new Date(),
  deliveredRemotely = false
): SavedInquiryRecord {
  const year = now.getUTCFullYear();
  const suffix = String(now.getTime()).slice(-5);
  return {
    referenceId: `SV-${year}-${suffix}`,
    mode: input.mode,
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    organization: input.organization.trim(),
    cityRegion: input.cityRegion.trim(),
    volumeTier: input.volumeTier.trim(),
    audienceType: input.audienceType,
    category: input.category,
    message: input.message.trim(),
    submittedAt: now.toISOString(),
    deliveredRemotely,
  };
}

export function getCategoryLabel(category: CategoryFilter): string {
  switch (category) {
    case 'all':
      return 'All Categories';
    case 'food-products':
      return 'Food Products';
    case 'pet-nutrition':
      return 'Pet Nutrition';
    case 'health-supplements':
      return 'Health Supplements';
    case 'consumer-products':
      return 'Consumer Products';
  }
}

export function getAudienceLabel(audience: AudienceSegmentId): string {
  switch (audience) {
    case 'b2c':
      return 'Individual Consumer (B2C)';
    case 'b2b':
      return 'Retailer / Distributor (B2B)';
    case 'institutional':
      return 'Corporate / Institutional';
  }
}

export function formatInquirySummary(record: SavedInquiryRecord): string {
  const lines = [
    `Reference: ${record.referenceId}`,
    `Type: ${record.mode === 'b2b' ? 'B2B / Bulk Partnership Inquiry' : 'Launch Waitlist Request'}`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Buyer Profile: ${getAudienceLabel(record.audienceType)}`,
    `Category: ${getCategoryLabel(record.category)}`,
  ];

  if (record.organization) {
    lines.push(`Organization: ${record.organization}`);
  }
  if (record.cityRegion) {
    lines.push(`City / Region: ${record.cityRegion}`);
  }
  if (record.volumeTier && record.mode === 'b2b') {
    lines.push(`Estimated Volume: ${record.volumeTier}`);
  }
  if (record.message) {
    lines.push('', 'Notes:', record.message);
  }

  return lines.join('\n');
}

export function buildMailtoUrl(record: SavedInquiryRecord): string {
  const subjectPrefix =
    record.mode === 'b2b' ? 'B2B Partnership Inquiry' : 'Launch Waitlist Registration';
  const subject = `${subjectPrefix} – ${getCategoryLabel(record.category)} (${record.referenceId})`;
  const body = formatInquirySummary(record);

  return `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function calculateCostTotal(slices: { percent: number }[]): number {
  return slices.reduce((sum, slice) => sum + slice.percent, 0);
}

export function loadSavedInquiries(
  storage: Pick<Storage, 'getItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): SavedInquiryRecord[] {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (entry): entry is SavedInquiryRecord =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as SavedInquiryRecord).referenceId === 'string' &&
        typeof (entry as SavedInquiryRecord).email === 'string'
    );
  } catch {
    return [];
  }
}

export function persistInquiryRecord(
  record: SavedInquiryRecord,
  storage: Pick<Storage, 'getItem' | 'setItem'> | undefined = typeof window !== 'undefined'
    ? window.localStorage
    : undefined
): SavedInquiryRecord[] {
  const existing = loadSavedInquiries(storage);
  const updated = [record, ...existing].slice(0, 5);
  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
  return updated;
}
