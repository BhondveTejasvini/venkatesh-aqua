import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { HERO_IMAGE, TRUST_STRIP_ITEMS } from '../data/products';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const defaultWhatsAppUrl = buildWhatsAppUrl();

  return (
    <section id="home" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-sky-800 tracking-wide mb-4">
                Bhondvewadi, Baramati · Dist Pune
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance] max-w-xl">
                Pure Drinking Water &amp; BS-VI Fleet AdBlue, Supplied Directly.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Welcome to <strong className="font-semibold text-slate-900">{BUSINESS_INFO.name}</strong>.
                We serve households, offices, events, and commercial transport operators across Morgaon Supe Road
                and Baramati with hygienic Aqua drinking water, sanitized 20L water jars, and ISO-grade AdBlue.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center gap-2 font-medium text-slate-800 hover:text-sky-800 transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span>{BUSINESS_INFO.serviceHours}</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Venkatesh Enterprises — Aqua Water, 20L Jars & AdBlue"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Trust Strip Below Split */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_STRIP_ITEMS.map((item) => (
            <div key={item.title} className="space-y-1">
              <h2 className="text-sm font-semibold text-slate-900">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-snug">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
