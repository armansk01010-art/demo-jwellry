import React, { useState } from 'react';
import { ArrowUp, Mail, Phone, MapPin, Instagram, Facebook, X } from 'lucide-react';
import { StoreConfig, ActiveRoute, PolicyItem } from '../types/store';

interface FooterProps {
  config: StoreConfig;
  onNavigate: (route: ActiveRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onNavigate }) => {
  const { brand, categories, settings } = config;
  const [activePolicy, setActivePolicy] = useState<PolicyItem | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutClick = () => {
    onNavigate({ page: 'home' });
    setTimeout(() => {
      document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <footer className="bg-surface text-charcoal border-t border-line pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-line">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="font-serif text-2xl font-semibold tracking-[0.14em] uppercase text-ink">
              {brand.name}
            </div>
            {brand.tagline && (
              <p className="text-sm text-muted leading-relaxed max-w-sm">
                {brand.tagline}
              </p>
            )}

            {(brand.contact.social?.instagram || brand.contact.social?.facebook) && (
              <div className="flex items-center gap-3 pt-1">
                {brand.contact.social?.instagram && (
                  <a
                    href={brand.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center border border-line rounded-[4px] bg-paper text-charcoal hover:text-accent hover:border-accent transition-colors"
                  >
                    <Instagram className="w-4 h-4 stroke-[1.6]" />
                  </a>
                )}
                {brand.contact.social?.facebook && (
                  <a
                    href={brand.contact.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center border border-line rounded-[4px] bg-paper text-charcoal hover:text-accent hover:border-accent transition-colors"
                  >
                    <Facebook className="w-4 h-4 stroke-[1.6]" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink font-sans">
              Shop
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'category', slug: cat.slug });
                      scrollToTop();
                    }}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Information & Policies */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink font-sans">
              Information
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <button
                  type="button"
                  onClick={handleAboutClick}
                  className="hover:text-accent transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'contact' });
                    scrollToTop();
                  }}
                  className="hover:text-accent transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              {settings.policies?.map((policy) => (
                <li key={policy.id}>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(policy)}
                    className="hover:text-accent transition-colors cursor-pointer text-left"
                  >
                    {policy.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink font-sans">
              Client Care
            </h3>
            <div className="space-y-2.5 text-sm text-muted">
              {brand.contact.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <a
                    href={`mailto:${brand.contact.email}`}
                    className="hover:text-accent transition-colors break-all"
                  >
                    {brand.contact.email}
                  </a>
                </div>
              )}
              {brand.contact.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <span>{brand.contact.phone}</span>
                </div>
              )}
              {brand.contact.address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                  <span>{brand.contact.address}</span>
                </div>
              )}
              {brand.contact.hours && (
                <p className="text-xs text-muted pt-1">{brand.contact.hours}</p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Payment Methods + Back to Top */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>

          {settings.acceptedPayments.length > 0 && (
            <div
              aria-label="Accepted payment methods"
              className="flex items-center gap-2 flex-wrap justify-center"
            >
              {settings.acceptedPayments.map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 bg-paper border border-line rounded-[4px] text-[11px] font-medium text-charcoal tracking-wide"
                >
                  {method}
                </span>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[40px] inline-flex items-center gap-1.5 text-charcoal hover:text-accent font-medium transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePolicy.title}
          onClick={() => setActivePolicy(null)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-paper max-w-md w-full rounded-[6px] border border-line p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-serif text-xl font-semibold text-ink">
                {activePolicy.title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-charcoal leading-relaxed">
              {activePolicy.summary}
            </p>
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="w-full min-h-[44px] py-2.5 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
