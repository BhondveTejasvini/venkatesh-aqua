import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  initialPackId?: string;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  initialPackId,
  onClose,
}: ProductDetailModalProps) {
  const [selectedPackId, setSelectedPackId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedPackId(initialPackId || product.packOptions[0]?.id || '');
      setQuantity(1);
    }
  }, [product, initialPackId]);

  useEffect(() => {
    if (!product) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activePack =
    product.packOptions.find((pack) => pack.id === selectedPackId) ||
    product.packOptions[0];

  const whatsappUrl = buildProductWhatsAppUrl(
    product.name,
    activePack?.label,
    quantity
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-slate-200 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4 bg-white border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">{product.kicker}</p>
            <h3
              id="product-modal-title"
              className="text-lg sm:text-xl font-bold text-slate-900"
            >
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${product.name} details`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
            <div className="md:col-span-5 aspect-[16/10] md:aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Pack Size Selection */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  Select Pack Size / Format
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.packOptions.map((pack) => {
                    const isSelected = pack.id === activePack?.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                          isSelected
                            ? 'bg-sky-800 text-white border-sky-800'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {pack.label}
                      </button>
                    );
                  })}
                </div>
                {activePack && (
                  <p className="text-xs text-slate-600 pt-1">
                    <span className="font-medium text-slate-800">
                      {activePack.unitSummary}
                    </span>{' '}
                    · {activePack.idealFor}
                  </p>
                )}
              </div>

              {/* Quantity Stepper */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Estimated Quantity
                  </span>
                  <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-10 h-10 inline-flex items-center justify-center text-slate-700 hover:bg-slate-200/70 rounded-l-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="modal-quantity"
                      className="w-12 text-center font-mono text-sm font-semibold tabular-nums text-slate-900"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-10 h-10 inline-flex items-center justify-center text-slate-700 hover:bg-slate-200/70 rounded-r-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Specifications Table */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-3">
                Product Specifications
              </h4>
              <dl className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="px-4 py-2.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <dt className="text-slate-500 shrink-0">{spec.label}</dt>
                    <dd className="text-slate-900 font-medium text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-3">
                Common Applications
              </h4>
              <ul className="space-y-2 text-sm text-slate-700">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
