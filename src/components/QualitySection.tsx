
import {
  MessageCircle,
  Truck,
  PackageCheck,
  Boxes,
  Handshake,
} from 'lucide-react';
import { QUALITY_PILLARS } from '../data/products';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

const icons = [Truck, PackageCheck, Boxes, Handshake];

export function QualitySection() {
  return (
    <section id="quality" className="py-16 lg:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-sky-300 mb-3">
                WHY VENKATESH ENTERPRISES
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Your Wholesale Supply Partner for AdBlue & Water Jars
              </h2>

              <p className="mt-5 text-base text-slate-300 leading-relaxed">
                We focus on supplying AdBlue and branded water jars to
                businesses that need dependable product availability.
                Whether you are a retailer, distributor, transport operator
                or bulk purchaser, contact us for your requirements.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-800 border border-slate-700">
              <p className="text-xs font-semibold tracking-wide text-sky-300">
                OUR PRODUCT RANGE
              </p>

              <div className="grid grid-cols-2 gap-5 mt-5">
                <div>
                  <p className="text-3xl font-bold">10L / 20L</p>
                  <p className="text-sm text-slate-300 mt-2">
                    AdBlue buckets
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold">18L</p>
                  <p className="text-sm text-slate-300 mt-2">
                    Branded water jars
                  </p>
                </div>

                <div className="col-span-2 border-t border-slate-700 pt-4">
                  <p className="text-2xl font-bold">7L / 10L</p>
                  <p className="text-sm text-slate-300 mt-1">
                    Jeeto water jars
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hi Venkatesh Enterprises, please share your wholesale product catalogue and bulk rates.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Request Wholesale Rates
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-700 border-y border-slate-700">
            {QUALITY_PILLARS.map((pillar, index) => {
              const Icon = icons[index];

              return (
                <div
                  key={pillar.number}
                  className="py-7 grid grid-cols-12 gap-4"
                >
                  <div className="col-span-2 sm:col-span-1">
                    <span className="font-mono text-lg font-bold text-sky-300">
                      {pillar.number}
                    </span>
                  </div>

                  <div className="col-span-10 sm:col-span-11">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-sky-300 shrink-0" />
                      <h3 className="text-lg sm:text-xl font-semibold">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-12 text-xs text-slate-400">
          Serving {BUSINESS_INFO.serviceArea} · {BUSINESS_INFO.serviceHours}
        </p>
      </div>
    </section>
  );
}
3