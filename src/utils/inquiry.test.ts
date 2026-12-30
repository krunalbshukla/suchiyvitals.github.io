import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCT_CATEGORIES, TRANSPARENCY_EXAMPLES } from '../data/brand';
import {
  buildMailtoUrl,
  calculateCostTotal,
  createInquiryRecord,
  filterCategories,
  formatInquirySummary,
  isValidEmail,
  loadSavedInquiries,
  persistInquiryRecord,
  validateInquiryForm,
  type InquiryFormInput,
} from './inquiry';

function createMemoryStorage(): Pick<Storage, 'getItem' | 'setItem'> {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

test('filterCategories returns all 4 items for "all" and narrows for specific category', () => {
  const all = filterCategories(PRODUCT_CATEGORIES, 'all');
  assert.equal(all.length, 4);

  const pets = filterCategories(PRODUCT_CATEGORIES, 'pet-nutrition');
  assert.equal(pets.length, 1);
  assert.equal(pets[0].title, 'Pet Nutrition');
});

test('all transparency cost breakdowns sum strictly to 100 percent', () => {
  for (const example of TRANSPARENCY_EXAMPLES) {
    assert.equal(
      calculateCostTotal(example.costBreakdown),
      100,
      `Expected ${example.id} breakdown to equal 100%`
    );
  }
});

test('isValidEmail validates standard addresses and rejects malformed inputs', () => {
  assert.equal(isValidEmail('ananya@example.com'), true);
  assert.equal(isValidEmail('  shukla@suchiyvitals.com '), true);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('user@domain'), false);
});

test('validateInquiryForm requires name and valid email for waitlist mode', () => {
  const invalid: InquiryFormInput = {
    mode: 'waitlist',
    fullName: 'A',
    email: 'not-an-email',
    organization: '',
    cityRegion: '',
    volumeTier: '',
    audienceType: 'b2c',
    category: 'all',
    message: '',
  };

  const errors = validateInquiryForm(invalid);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.equal(errors.organization, undefined);

  const valid: InquiryFormInput = {
    ...invalid,
    fullName: 'Aarav Patel',
    email: 'aarav@example.com',
  };
  assert.deepEqual(validateInquiryForm(valid), {});
});

test('validateInquiryForm enforces organization and message for B2B mode', () => {
  const missingB2BFields: InquiryFormInput = {
    mode: 'b2b',
    fullName: 'Meera Shah',
    email: 'meera@greenmart.com',
    organization: '',
    cityRegion: '',
    volumeTier: 'Starter Retail Order',
    audienceType: 'b2b',
    category: 'food-products',
    message: 'Hi',
  };

  const errors = validateInquiryForm(missingB2BFields);
  assert.ok(errors.organization);
  assert.ok(errors.message);

  const completeB2B: InquiryFormInput = {
    ...missingB2BFields,
    organization: 'GreenMart Organics',
    message: 'Interested in stocking clean-label pantry staples across 4 stores.',
  };
  assert.deepEqual(validateInquiryForm(completeB2B), {});
});

test('createInquiryRecord, formatInquirySummary, buildMailtoUrl, and storage round-trip cleanly', () => {
  const storage = createMemoryStorage();
  const fixedDate = new Date('2026-12-29T10:30:00.000Z');
  const record = createInquiryRecord(
    {
      mode: 'b2b',
      fullName: 'Rohan Desai',
      email: 'ROHAN@HEALTHSTORE.COM ',
      organization: 'HealthStore Direct',
      cityRegion: 'Western Region',
      volumeTier: 'Regional Distribution',
      audienceType: 'b2b',
      category: 'health-supplements',
      message: 'Seeking wholesale catalogue and launch timeline for supplements.',
    },
    fixedDate,
    false
  );

  assert.match(record.referenceId, /^SV-2026-\d{5}$/);
  assert.equal(record.email, 'rohan@healthstore.com');
  assert.equal(record.deliveredRemotely, false);

  const summary = formatInquirySummary(record);
  assert.match(summary, /HealthStore Direct/);
  assert.match(summary, /Regional Distribution/);

  const mailto = buildMailtoUrl(record);
  assert.ok(mailto.startsWith('mailto:shukla@suchiyvitals.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent(record.referenceId)));

  const updated = persistInquiryRecord(record, storage);
  assert.equal(updated.length, 1);

  const loaded = loadSavedInquiries(storage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].referenceId, record.referenceId);
  assert.equal(loaded[0].organization, 'HealthStore Direct');
});
