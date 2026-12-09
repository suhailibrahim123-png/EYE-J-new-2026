import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizePhoneForWhatsApp,
  buildWhatsAppUrl,
  buildServiceEnquiryMessage,
  buildContactEnquiryMessage,
  validateContactForm,
  filterGalleryItems,
  getNextLightboxIndex,
  easeOutCubic,
  type GalleryItem,
} from './surveyUtils';

test('sanitizePhoneForWhatsApp normalizes local, zero-prefixed, and international formats', () => {
  assert.equal(sanitizePhoneForWhatsApp('95679 19466'), '919567919466');
  assert.equal(sanitizePhoneForWhatsApp('095679 19466'), '919567919466');
  assert.equal(sanitizePhoneForWhatsApp('+91 95679 19466'), '919567919466');
  assert.equal(sanitizePhoneForWhatsApp('919567919466'), '919567919466');
});

test('buildWhatsAppUrl builds properly encoded wa.me deep link', () => {
  const url = buildWhatsAppUrl('095679 19466', 'Hello & welcome');
  assert.equal(url, 'https://wa.me/919567919466?text=Hello%20%26%20welcome');
});

test('buildServiceEnquiryMessage includes service title and optional location', () => {
  const msg = buildServiceEnquiryMessage('Total Station Survey', 'Kozhikode');
  assert.match(msg, /Total Station Survey/);
  assert.match(msg, /Project Location: Kozhikode/);
});

test('buildContactEnquiryMessage formats all submitted fields clearly', () => {
  const msg = buildContactEnquiryMessage({
    fullName: 'Arjun Nair',
    phone: '95679 19466',
    location: 'Coimbatore',
    service: 'Piling Point Setting',
    description: 'Commercial tower foundation piling grid layout.',
  });
  assert.match(msg, /Name: Arjun Nair/);
  assert.match(msg, /Phone: 95679 19466/);
  assert.match(msg, /Project Location: Coimbatore/);
  assert.match(msg, /Required Service: Piling Point Setting/);
  assert.match(msg, /Commercial tower foundation piling grid layout\./);
});

test('validateContactForm rejects empty or invalid input with field-specific errors', () => {
  const emptyRes = validateContactForm({
    fullName: '',
    phone: '123',
    location: '',
    service: '',
    description: 'short',
  });
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.errors.fullName);
  assert.ok(emptyRes.errors.phone);
  assert.ok(emptyRes.errors.location);
  assert.ok(emptyRes.errors.service);
  assert.ok(emptyRes.errors.description);
});

test('validateContactForm passes valid input', () => {
  const validRes = validateContactForm({
    fullName: 'Meera Menon',
    phone: '095679 19466',
    location: 'Kakkattil, Kozhikode',
    service: 'Plot Demarcation',
    description: 'Need boundary demarcation and DWG drawing for a 1.5-acre residential parcel.',
  });
  assert.equal(validRes.valid, true);
  assert.deepEqual(validRes.errors, {});
});

test('filterGalleryItems returns all items for All and exact subset for a category', () => {
  const sample: GalleryItem[] = [
    {
      id: '1',
      slotNumber: '01',
      title: 'TS Field Setup',
      category: 'Total Station Survey',
      location: 'Kerala',
      description: 'Field station',
      aspect: 'wide',
      mediaType: 'photo',
      replacementSlot: 'assets/images/gallery/total-station-01.jpg',
    },
    {
      id: '2',
      slotNumber: '02',
      title: 'Piling Grid',
      category: 'Piling Point Setting',
      location: 'Chennai',
      description: 'Piling points',
      aspect: 'square',
      mediaType: 'photo',
      replacementSlot: 'assets/images/gallery/piling-project-01.jpg',
    },
  ];
  assert.equal(filterGalleryItems(sample, 'All').length, 2);
  assert.equal(filterGalleryItems(sample, 'Piling Point Setting').length, 1);
  assert.equal(filterGalleryItems(sample, 'Piling Point Setting')[0].id, '2');
  assert.equal(filterGalleryItems(sample, 'Road Survey').length, 0);
});

test('getNextLightboxIndex wraps cleanly forward and backward', () => {
  assert.equal(getNextLightboxIndex(0, 5, 'next'), 1);
  assert.equal(getNextLightboxIndex(4, 5, 'next'), 0);
  assert.equal(getNextLightboxIndex(0, 5, 'prev'), 4);
  assert.equal(getNextLightboxIndex(2, 5, 'prev'), 1);
  assert.equal(getNextLightboxIndex(0, 0, 'next'), -1);
});

test('easeOutCubic clamps boundaries and monotonically increases', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5 && easeOutCubic(0.5) < 1);
});
