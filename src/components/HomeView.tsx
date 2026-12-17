import React, { useState, useEffect } from 'react';
import { ArrowRight, X, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { StoreConfig, ProductConfig, ActiveRoute } from '../types/store';
import { ResponsiveImage } from './ResponsiveImage';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  config: StoreConfig;
  wishlistIds: number[];
  onNavigate: (route: ActiveRoute) => void;
  onQuickAdd: (product: ProductConfig) => void;
  onToggleWishlist: (productId: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  config,
  wishlistIds,
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const { brand, categories, products, lookbook, testimonials, settings } = config;

  // Lightbox state for Lookbook gallery
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const featuredProducts = products
    .filter((p) => p.isFeatured)
    .slice(0, 6);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 6);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lookbook.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + lookbook.length) % lookbook.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, lookbook.length]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!emailValid) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        aria-label="Campaign Hero"
        className="relative min-h-[88svh] md:min-h-[92svh] flex items-end md:items-center overflow-hidden bg-ink"
      >
        <ResponsiveImage
          src={brand.heroImage}
          alt={`${brand.name} — ${brand.heroTitle}`}
          eager
          aspectClass="h-full w-full"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000"
        />

        {/* Measured contrast scrim for legible overlay text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:py-24">
          <div className="max-w-xl space-y-5 animate-section-in">
            {brand.tagline && (
              <p className="text-xs uppercase tracking-[0.22em] font-medium text-white/90">
                {brand.tagline}
              </p>
            )}

            <h1 className="font-serif text-[40px] sm:text-[46px] md:text-[52px] font-semibold text-white leading-[1.12] tracking-tight text-balance">
              {brand.heroTitle}
            </h1>

            {brand.heroSubtitle && (
              <p className="text-base text-white/90 leading-relaxed max-w-[48ch]">
                {brand.heroSubtitle}
              </p>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  const targetSlug = categories[0]?.slug || 'all';
                  onNavigate({ page: 'category', slug: targetSlug });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[48px] px-7 py-3 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] transition-colors inline-flex items-center gap-3 cursor-pointer"
              >
                <span>{brand.heroCtaLabel || 'Shop Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS / CATEGORIES */}
      {categories.length > 0 && (
        <section
          aria-labelledby="heading-categories"
          className="py-16 md:py-24 bg-canvas border-b border-line"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-accent mb-2">
                  Curated Edit
                </p>
                <h2
                  id="heading-categories"
                  className="font-serif text-[28px] md:text-[32px] font-semibold text-ink leading-tight"
                >
                  Featured Collections
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'category', slug: 'all' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs uppercase tracking-[0.16em] font-semibold text-charcoal hover:text-accent transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <span>View All Apparel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'category', slug: cat.slug });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group relative aspect-[3/4] w-full rounded-[6px] overflow-hidden bg-surface border border-line text-left cursor-pointer"
                >
                  <ResponsiveImage
                    src={cat.image}
                    alt={`${cat.name} clothing collection`}
                    aspectClass="aspect-[3/4]"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {cat.name}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-white/90 group-hover:text-accent transition-colors">
                      <span>Shop</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. PRODUCT HIGHLIGHTS */}
      {displayProducts.length > 0 && (
        <section
          aria-labelledby="heading-highlights"
          className="py-16 md:py-24 bg-surface border-b border-line"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-accent mb-2">
                  Selected Pieces
                </p>
                <h2
                  id="heading-highlights"
                  className="font-serif text-[28px] md:text-[32px] font-semibold text-ink leading-tight"
                >
                  Product Highlights
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'category', slug: 'all' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[44px] px-5 py-2.5 bg-paper border border-accent text-accent hover:bg-accent hover:text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] transition-colors self-start sm:self-auto cursor-pointer"
              >
                Browse Catalog
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {displayProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currencySymbol={settings.currencySymbol}
                  enableWishlist={settings.enableWishlist}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onSelectProduct={(slug) => {
                    onNavigate({ page: 'product', slug });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onQuickAdd={onQuickAdd}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. ABOUT / BRAND STORY */}
      {brand.aboutDescription && (
        <section
          id="about-section"
          aria-labelledby="heading-about"
          className="py-16 md:py-24 bg-canvas border-b border-line"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-accent">
                  The Atelier
                </p>
                <h2
                  id="heading-about"
                  className="font-serif text-[28px] md:text-[32px] font-semibold text-ink leading-tight"
                >
                  {brand.aboutTitle}
                </h2>
                <p className="text-base text-charcoal leading-[1.65] max-w-[54ch]">
                  {brand.aboutDescription}
                </p>
                {brand.aboutSecondaryText && (
                  <p className="text-sm text-muted leading-[1.65] max-w-[54ch]">
                    {brand.aboutSecondaryText}
                  </p>
                )}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'contact' });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[44px] px-6 py-2.5 bg-transparent border border-accent text-accent hover:bg-accent hover:text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] transition-colors cursor-pointer"
                  >
                    Book an Appointment
                  </button>
                </div>
              </div>

              {brand.aboutImage && (
                <div className="lg:col-span-6">
                  <div className="aspect-[4/3] w-full rounded-[6px] overflow-hidden border border-line bg-surface">
                    <ResponsiveImage
                      src={brand.aboutImage}
                      alt={`${brand.name} fabric and tailoring workspace`}
                      aspectClass="aspect-[4/3]"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 5. IMAGE GALLERY / EDITORIAL LOOKBOOK */}
      {lookbook.length > 0 && (
        <section
          aria-labelledby="heading-lookbook"
          className="py-16 md:py-24 bg-surface border-b border-line"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-xs uppercase tracking-[0.2em] font-medium text-accent mb-2">
                Seasonal Studies
              </p>
              <h2
                id="heading-lookbook"
                className="font-serif text-[28px] md:text-[32px] font-semibold text-ink leading-tight"
              >
                Editorial Lookbook
              </h2>
              <p className="text-sm text-muted mt-2">
                Select any frame to view textile details in full screen.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {lookbook.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[3/4] w-full rounded-[6px] overflow-hidden border border-line bg-paper text-left cursor-pointer"
                >
                  <ResponsiveImage
                    src={item.image}
                    alt={item.alt}
                    aspectClass="aspect-[3/4]"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs text-white font-medium line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. TESTIMONIALS (Rendered only when verified data is supplied in storeConfig) */}
      {testimonials.length > 0 && (
        <section
          aria-labelledby="heading-testimonials"
          className="py-16 md:py-24 bg-canvas border-b border-line"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              id="heading-testimonials"
              className="font-serif text-[28px] md:text-[32px] font-semibold text-ink text-center mb-10"
            >
              Client Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="p-6 bg-paper border border-line rounded-[6px] flex flex-col justify-between gap-4"
                >
                  <p className="font-serif text-lg italic text-charcoal leading-relaxed">
                    “{t.quote}”
                  </p>
                  <footer className="text-xs text-muted uppercase tracking-[0.14em]">
                    {t.author}
                    {t.location ? ` · ${t.location}` : ''}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. NEWSLETTER / PROMOTION */}
      {settings.enableNewsletter && (
        <section
          aria-labelledby="heading-newsletter"
          className="py-16 md:py-20 bg-canvas border-b border-line"
        >
          <div className="max-w-[640px] mx-auto px-4 sm:px-6 text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] font-medium text-accent">
              Private Dispatch
            </p>
            <h2
              id="heading-newsletter"
              className="font-serif text-[28px] md:text-[32px] font-semibold text-ink"
            >
              {settings.newsletterHeading || 'Join Our List'}
            </h2>
            {settings.newsletterSubtext && (
              <p className="text-sm text-muted leading-relaxed">
                {settings.newsletterSubtext}
              </p>
            )}

            {newsletterSubscribed ? (
              <div className="mt-4 p-4 bg-surface border border-line rounded-[6px] inline-flex items-center gap-2 text-sm text-ink">
                <Check className="w-4 h-4 text-accent" />
                <span>Thank you for subscribing to {brand.name}.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-end gap-3 text-left"
              >
                <div className="flex-1">
                  <label
                    htmlFor="newsletter-email"
                    className="block text-xs uppercase tracking-[0.14em] text-muted mb-1"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 py-3 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] transition-colors shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}

            {newsletterError && (
              <p className="text-xs text-red-700 font-medium" role="alert">
                {newsletterError}
              </p>
            )}
          </div>
        </section>
      )}

      {/* LOOKBOOK LIGHTBOX MODAL */}
      {lightboxIndex !== null && lookbook[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Lookbook Image Preview"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-accent cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {lookbook.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + lookbook.length) % lookbook.length
                );
              }}
              aria-label="Previous lookbook photo"
              className="absolute left-3 sm:left-6 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/50 text-white hover:text-accent cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full flex flex-col items-center gap-3"
          >
            <img
              src={lookbook[lightboxIndex].image}
              alt={lookbook[lightboxIndex].alt}
              className="max-h-[78vh] w-auto object-contain rounded-[4px]"
            />
            <p className="text-sm text-white/90 text-center">
              {lookbook[lightboxIndex].caption}
            </p>
          </div>

          {lookbook.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % lookbook.length);
              }}
              aria-label="Next lookbook photo"
              className="absolute right-3 sm:right-6 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-black/50 text-white hover:text-accent cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
