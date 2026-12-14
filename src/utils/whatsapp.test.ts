import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS_INFO,
  buildMapsSearchUrl,
  buildProductWhatsAppMessage,
  buildProductWhatsAppUrl,
  buildWhatsAppUrl,
  composeCustomInquiryMessage,
  normalizeIndianPhone,
  validateInquiryForm,
} from './whatsapp';

test('buildWhatsAppUrl uses business number and encodes default message', () => {
  const url = buildWhatsAppUrl();
  assert.ok(url.startsWith(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=`));
  assert.ok(url.includes(encodeURIComponent(BUSINESS_INFO.defaultWhatsAppMessage)));
});

test('buildProductWhatsAppUrl includes product name, pack size, and quantity', () => {
  const msg = buildProductWhatsAppMessage('AdBlue® DEF', '20L Jerrycan', 4);
  assert.equal(
    msg,
    'Hi Venkatesh Enterprises, I’m interested in AdBlue® DEF (20L Jerrycan) — Qty: 4. Please share pricing and availability.'
  );
  const url = buildProductWhatsAppUrl('AdBlue® DEF', '20L Jerrycan', 4);
  assert.equal(url, `https://wa.me/919981707554?text=${encodeURIComponent(msg)}`);
});

test('normalizeIndianPhone strips +91 and leading 0 cleanly', () => {
  assert.equal(normalizeIndianPhone('+91 99817 07554'), '9981707554');
  assert.equal(normalizeIndianPhone('09981707554'), '9981707554');
  assert.equal(normalizeIndianPhone('9981707554'), '9981707554');
});

test('validateInquiryForm rejects missing name, invalid phone, and empty product list', () => {
  const errors = validateInquiryForm({
    customerName: 'A',
    customerPhone: '12345',
    selectedProducts: [],
    quantityNote: '',
    message: '',
  });

  assert.ok(errors.customerName);
  assert.ok(errors.customerPhone);
  assert.ok(errors.selectedProducts);
});

test('validateInquiryForm passes for valid Indian mobile number and selected product', () => {
  const errors = validateInquiryForm({
    customerName: 'Rajesh Patil',
    customerPhone: '+91 98230 12345',
    selectedProducts: ['Aqua Drinking Water'],
    quantityNote: '10 cases',
    message: 'Need morning delivery near Morgaon Road',
  });

  assert.deepEqual(errors, {});
});

test('composeCustomInquiryMessage formats clean multiline inquiry', () => {
  const text = composeCustomInquiryMessage({
    customerName: 'Rajesh Patil',
    customerPhone: '9823012345',
    selectedProducts: ['20L Water Jars', 'AdBlue® DEF'],
    quantityNote: '5 jars weekly',
    message: 'Call before dispatch',
  });

  assert.match(text, /Name: Rajesh Patil/);
  assert.match(text, /Phone: 9823012345/);
  assert.match(text, /Products: 20L Water Jars, AdBlue® DEF/);
  assert.match(text, /Requirement: 5 jars weekly/);
  assert.match(text, /Note: Call before dispatch/);
});

test('buildMapsSearchUrl contains Bhondvewadi Baramati address', () => {
  const url = buildMapsSearchUrl();
  assert.ok(url.includes('412204'));
  assert.ok(url.includes('Bhondvewadi'));
});
