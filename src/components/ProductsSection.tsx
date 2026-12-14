
import { useState } from 'react';
import { MessageCircle, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_TABS,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/products';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { ProductDetailModal } from './ProductDetailModal';
import { ResilientImage } from './ResilientImage';

export function ProductsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>('all');

  const [selectedPacks, setSelectedPacks] = useState<Record<string, string>>({});
  const [modalProduct, setModalProduct] = useState<ProductItem | null>(null);

  const visibleProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const handleSelectPack = (productId: string, packId: string) => {
    setSelectedPacks((prev) => ({
      ...prev,
      [productId]: packId,
    }));
  };

  return (
    <section id="products" className="py-14 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sky-800 mb-2">
              WHOLESALE PRODUCT CATALOGUE
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              AdBlue & Water Jars for Wholesale Buyers
            </h2>

            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Explore our range of AdBlue buckets and branded drinking
              water jars. Select a product and pack size to enquire about
              wholesale prices and bulk availability.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter products"
            className="flex flex-wrap gap-1.5 p-1.5 bg-slate-200/70 rounded-xl"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="products-grid"
          className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {visibleProducts.map((product) => {
            const activePackId =
              selectedPacks[product.id] || product.packOptions[0].id;

            const activePack =
              product.packOptions.find((p) => p.id === activePackId) ||
              product.packOptions[0];

            const whatsappUrl = buildProductWhatsAppUrl(
              product.name,
              activePack.label
            );

            return (
              <article
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-sky-200 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <span className="absolute top-3 left-3 px-3 py-1.5 rounded-md bg-white/95 text-xs font-bold text-sky-900 shadow-sm">
                    {product.category === 'adblue'
                      ? 'ADBLUE'
                      : product.category === 'water-jars'
                        ? '18L WATER JAR'
                        : 'JEETO JAR'}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-500 tracking-wide">
                      {product.kicker}
                    </p>

                    <h3 className="text-xl font-bold text-slate-900">
                      {product.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    <div className="pt-2 space-y-2">
                      <span className="block text-xs font-bold text-slate-700">
                        Available Sizes
                      </span>

                      <div className="flex flex-wrap gap-2">
                        {product.packOptions.map((pack) => {
                          const selected = pack.id === activePack.id;

                          return (
                            <button
                              key={pack.id}
                              type="button"
                              onClick={() =>
                                handleSelectPack(product.id, pack.id)
                              }
                              aria-pressed={selected}
                              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                                selected
                                  ? 'bg-sky-800 text-white border-sky-800'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {pack.label}
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-xs text-slate-500">
                        {activePack.unitSummary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Wholesale Enquiry
                    </a>

                    <button
                      type="button"
                      onClick={() => setModalProduct(product)}
                      aria-label={`View ${product.name} specifications`}
                      className="inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Specs
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 p-7 sm:p-9 bg-slate-900 rounded-2xl text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold">
              Looking for bulk quantities?
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Contact us for wholesale rates, availability and supply enquiries.
            </p>
          </div>

          <a
            href={buildProductWhatsAppUrl('Bulk AdBlue and Water Jar Order', 'Wholesale quantity')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5" />
            Enquire for Bulk Order
          </a>
        </div>
      </div>

      <ProductDetailModal
        product={modalProduct}
        initialPackId={
          modalProduct ? selectedPacks[modalProduct.id] : undefined
        }
        onClose={() => setModalProduct(null)}
      />
    </section>
  );
}
