export const BUSINESS_INFO = {
  name: 'Venkatesh Enterprises',
  phoneDisplay: '+91 99817 07554',
  phoneRaw: '9981707554',
  whatsappNumber: '919981707554',
  telHref: 'tel:+919981707554',
  addressLine1: '37 Mail, Morgaon Supe Road, Vill/Post Bhondvewadi',
  addressLine2: 'Tal Baramati, Dist Pune, Pin 412204',
  fullAddress:
    '37 Mail, Morgaon Supe Road, Vill/Post Bhondvewadi, Tal Baramati, Dist Pune, Pin 412204',
  serviceHours: 'Mon – Sun · 7:00 AM – 9:00 PM',
  serviceArea: 'Bhondvewadi, Morgaon, Supe, Baramati & Pune District',
  defaultWhatsAppMessage: 'Hi, I’m interested in your products.',
} as const;

export interface InquiryFormInput {
  customerName: string;
  customerPhone: string;
  selectedProducts: string[];
  quantityNote: string;
  message: string;
}

export interface InquiryValidationErrors {
  customerName?: string;
  customerPhone?: string;
  selectedProducts?: string;
}

export function buildWhatsAppUrl(message: string = BUSINESS_INFO.defaultWhatsAppMessage): string {
  const trimmed = message.trim() || BUSINESS_INFO.defaultWhatsAppMessage;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(trimmed)}`;
}

export function buildProductWhatsAppMessage(
  productName: string,
  packSize?: string,
  quantity?: number
): string {
  const parts = [`Hi Venkatesh Enterprises, I’m interested in ${productName}`];
  if (packSize) {
    parts.push(`(${packSize})`);
  }
  if (quantity && quantity > 0) {
    parts.push(`— Qty: ${quantity}`);
  }
  return `${parts.join(' ')}. Please share pricing and availability.`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  packSize?: string,
  quantity?: number
): string {
  return buildWhatsAppUrl(buildProductWhatsAppMessage(productName, packSize, quantity));
}

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name (at least 2 characters).';
  }

  const normalizedPhone = normalizeIndianPhone(input.customerPhone);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.customerPhone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!input.selectedProducts || input.selectedProducts.length === 0) {
    errors.selectedProducts = 'Please select at least one product.';
  }

  return errors;
}

export function composeCustomInquiryMessage(input: InquiryFormInput): string {
  const normalizedPhone = normalizeIndianPhone(input.customerPhone);
  const lines = [
    'Hi Venkatesh Enterprises, I’m interested in your products.',
    `Name: ${input.customerName.trim()}`,
    `Phone: ${normalizedPhone}`,
    `Products: ${input.selectedProducts.join(', ')}`,
  ];

  if (input.quantityNote.trim()) {
    lines.push(`Requirement: ${input.quantityNote.trim()}`);
  }
  if (input.message.trim()) {
    lines.push(`Note: ${input.message.trim()}`);
  }

  return lines.join('\n');
}

export function buildMapsSearchUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BUSINESS_INFO.name}, ${BUSINESS_INFO.fullAddress}`
  )}`;
}
