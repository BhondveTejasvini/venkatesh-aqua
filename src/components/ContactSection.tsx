import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  buildMapsSearchUrl,
  buildWhatsAppUrl,
  composeCustomInquiryMessage,
  validateInquiryForm,
  type InquiryValidationErrors,
} from '../utils/whatsapp';

const PRODUCT_OPTIONS = [
  'Aqua Drinking Water',
  '20L Water Jars',
  'AdBlue® DEF',
];

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | 'summary' | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([
    'Aqua Drinking Water',
  ]);
  const [quantityNote, setQuantityNote] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [composedInquiry, setComposedInquiry] = useState<string | null>(null);

  const handleCopy = async (text: string, field: 'phone' | 'address' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  };

  const toggleProduct = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName]
    );
    if (errors.selectedProducts) {
      setErrors((prev) => ({ ...prev, selectedProducts: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm({
      customerName,
      customerPhone,
      selectedProducts,
      quantityNote,
      message,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setComposedInquiry(null);
      return;
    }

    setErrors({});
    const formatted = composeCustomInquiryMessage({
      customerName,
      customerPhone,
      selectedProducts,
      quantityNote,
      message,
    });
    setComposedInquiry(formatted);
  };

  const handleReset = () => {
    setCustomerName('');
    setCustomerPhone('');
    setSelectedProducts(['Aqua Drinking Water']);
    setQuantityNote('');
    setMessage('');
    setErrors({});
    setComposedInquiry(null);
  };

  const defaultWhatsAppUrl = buildWhatsAppUrl();
  const mapsUrl = buildMapsSearchUrl();

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-sky-800 mb-2">
            Contact &amp; Location
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Reach Venkatesh Enterprises Directly
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Call us, visit our dispatch point on Morgaon Supe Road, or send an instant
            message on WhatsApp with your product requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Business Details & Prominent WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6">
            {/* Prominent WhatsApp Card */}
            <div className="p-6 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900">
                  Instant WhatsApp Order &amp; Enquiry
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Starts a chat with{' '}
                  <span className="font-semibold text-slate-900">
                    {BUSINESS_INFO.name}
                  </span>{' '}
                  prefilled with:{' '}
                  <span className="italic text-slate-800">
                    “{BUSINESS_INFO.defaultWhatsAppMessage}”
                  </span>
                </p>
              </div>

              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="primary-whatsapp-cta"
                className="inline-flex items-center justify-center gap-2.5 w-full px-5 py-3.5 text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Message Us on WhatsApp</span>
              </a>
            </div>

            {/* Structured Contact Details */}
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 divide-y divide-slate-200">
              {/* Phone */}
              <div className="pb-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-sky-800 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Phone &amp; WhatsApp Number
                    </p>
                    <a
                      href={BUSINESS_INFO.telHref}
                      className="mt-1 inline-block text-lg font-bold font-mono tabular-nums text-slate-900 hover:text-sky-800 transition-colors"
                    >
                      {BUSINESS_INFO.phoneRaw}
                    </a>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Tap to dial directly ({BUSINESS_INFO.phoneDisplay})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(BUSINESS_INFO.phoneRaw, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Address */}
              <div className="py-5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-sky-800 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Business Address
                      </p>
                      <address className="mt-1 not-italic text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                        {BUSINESS_INFO.name}
                        <br />
                        {BUSINESS_INFO.addressLine1}
                        <br />
                        {BUSINESS_INFO.addressLine2}
                      </address>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(BUSINESS_INFO.fullAddress, 'address')}
                    aria-label="Copy business address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pl-8">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-sky-900 hover:underline underline-offset-4"
                  >
                    <span>Open Location in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Hours & Coverage */}
              <div className="pt-5 flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-sky-800 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Dispatch Hours &amp; Coverage
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {BUSINESS_INFO.serviceHours}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {BUSINESS_INFO.serviceArea}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quick Enquiry & WhatsApp Builder */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Quick Enquiry &amp; Order Builder
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Fill in your requirements below to prepare a ready-to-send WhatsApp
                  order message — no account or login needed.
                </p>
              </div>

              {composedInquiry ? (
                <div
                  data-testid="inquiry-confirmation"
                  className="p-6 rounded-xl bg-white border border-emerald-200 space-y-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-emerald-800">
                        Enquiry Ready to Send
                      </p>
                      <h4 className="text-lg font-bold text-slate-900 mt-0.5">
                        Your message for {BUSINESS_INFO.name}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4"
                    >
                      Edit / New Enquiry
                    </button>
                  </div>

                  <pre className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                    {composedInquiry}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(composedInquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(composedInquiry, 'summary')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'summary' ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Enquiry Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Your Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({
                              ...prev,
                              customerName: undefined,
                            }));
                          }
                        }}
                        placeholder="e.g. Rajesh Patil"
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={
                          errors.customerName ? 'customer-name-error' : undefined
                        }
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-sky-700 ${
                          errors.customerName
                            ? 'border-rose-500'
                            : 'border-slate-300'
                        }`}
                      />
                      {errors.customerName && (
                        <p
                          id="customer-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-700"
                        >
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        Mobile Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        inputMode="numeric"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          if (errors.customerPhone) {
                            setErrors((prev) => ({
                              ...prev,
                              customerPhone: undefined,
                            }));
                          }
                        }}
                        placeholder="e.g. 9823012345"
                        aria-invalid={Boolean(errors.customerPhone)}
                        aria-describedby={
                          errors.customerPhone ? 'customer-phone-error' : undefined
                        }
                        className={`w-full px-3.5 py-2.5 text-sm font-mono bg-white border rounded-lg text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-2 focus:outline-sky-700 ${
                          errors.customerPhone
                            ? 'border-rose-500'
                            : 'border-slate-300'
                        }`}
                      />
                      {errors.customerPhone && (
                        <p
                          id="customer-phone-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-700"
                        >
                          {errors.customerPhone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Product Selection */}
                  <div>
                    <span className="block text-sm font-semibold text-slate-800 mb-2">
                      Products Needed <span className="text-rose-600">*</span>
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {PRODUCT_OPTIONS.map((productName) => {
                        const isChecked = selectedProducts.includes(productName);
                        return (
                          <button
                            key={productName}
                            type="button"
                            onClick={() => toggleProduct(productName)}
                            aria-pressed={isChecked}
                            className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                              isChecked
                                ? 'bg-sky-800 text-white border-sky-800'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {isChecked && (
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                            <span>{productName}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.selectedProducts && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-700"
                      >
                        {errors.selectedProducts}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quantity-note"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Estimated Quantity or Frequency
                    </label>
                    <input
                      id="quantity-note"
                      type="text"
                      value={quantityNote}
                      onChange={(e) => setQuantityNote(e.target.value)}
                      placeholder="e.g. 5 Water Jars weekly, 10 cases 1L water, or 2 AdBlue 20L cans"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-sky-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="custom-message"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Delivery Location or Additional Note
                    </label>
                    <textarea
                      id="custom-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your village/area near Morgaon Supe Road or preferred delivery time"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-sky-700 resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-sky-800 hover:bg-sky-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Prepare WhatsApp Enquiry</span>
                    </button>

                    <span className="text-xs text-slate-500">
                      Instant local message preview · Direct to {BUSINESS_INFO.phoneRaw}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
