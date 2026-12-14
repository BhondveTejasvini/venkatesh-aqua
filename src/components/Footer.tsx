import { BUSINESS_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5 space-y-2">
            <p className="text-lg font-bold tracking-tight text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Supplying Aqua drinking water, 20L hygienic water jars, and ISO-grade
              AdBlue across Baramati and Pune District.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="text-xs font-semibold text-slate-400">Navigation</p>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-white transition-colors">
                  Quality &amp; Supply
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-slate-400">Address &amp; Phone</p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={BUSINESS_INFO.telHref}
                className="font-mono tabular-nums text-white hover:text-sky-300 transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 hover:text-emerald-200 font-medium transition-colors"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.serviceHours}</p>
        </div>
      </div>
    </footer>
  );
}
