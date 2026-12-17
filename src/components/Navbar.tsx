import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { BrandConfig, CategoryConfig, ActiveRoute } from '../types/store';

interface NavbarProps {
  brand: BrandConfig;
  categories: CategoryConfig[];
  activeRoute: ActiveRoute;
  cartCount: number;
  wishlistCount: number;
  enableWishlist: boolean;
  onNavigate: (route: ActiveRoute) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  brand,
  categories,
  activeRoute,
  cartCount,
  wishlistCount,
  enableWishlist,
  onNavigate,
  onOpenCart,
  onOpenSearch,
  onOpenWishlist,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isTransparent = activeRoute.page === 'home' && !scrolled && !mobileMenuOpen;

  const handleNavClick = (route: ActiveRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutScroll = () => {
    setMobileMenuOpen(false);
    if (activeRoute.page !== 'home') {
      onNavigate({ page: 'home' });
      setTimeout(() => {
        document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent text-white border-b border-white/15'
            : 'bg-canvas/95 backdrop-blur-md text-charcoal border-b border-line shadow-2xs'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
          {/* Brand Logo (Left) */}
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'home' })}
            className="text-left cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-accent"
          >
            {brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-8 w-auto object-contain"
              />
            ) : (
              <span
                className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase transition-colors ${
                  isTransparent ? 'text-white' : 'text-ink'
                }`}
              >
                {brand.name}
              </span>
            )}
          </button>

          {/* Desktop Navigation Links (Center) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {categories.slice(0, 4).map((cat) => {
              const isActive =
                activeRoute.page === 'category' && activeRoute.slug === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleNavClick({ page: 'category', slug: cat.slug })}
                  className={`text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors cursor-pointer ${
                    isActive
                      ? 'border-accent text-accent'
                      : isTransparent
                      ? 'border-transparent text-white/90 hover:text-white hover:border-white/70'
                      : 'border-transparent text-charcoal hover:text-accent hover:border-accent'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleAboutScroll}
              className={`text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-white/90 hover:text-white hover:border-white/70'
                  : 'text-charcoal hover:text-accent hover:border-accent'
              }`}
            >
              About
            </button>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-charcoal hover:text-accent hover:bg-surface'
              }`}
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            {enableWishlist && (
              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Wishlist (${wishlistCount} saved items)`}
                className={`relative min-w-[44px] min-h-[44px] hidden sm:flex items-center justify-center rounded-[4px] transition-colors cursor-pointer ${
                  isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-charcoal hover:text-accent hover:bg-surface'
                }`}
              >
                <Heart className="w-5 h-5 stroke-[1.5]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-2 right-1.5 min-w-[16px] h-4 px-1 bg-accent text-white text-[10px] font-semibold rounded-full flex items-center justify-center tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className={`relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-charcoal hover:text-accent hover:bg-surface'
              }`}
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-1.5 min-w-[16px] h-4 px-1 bg-accent text-white text-[10px] font-semibold rounded-full flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] transition-colors cursor-pointer ${
                isTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-charcoal hover:text-accent hover:bg-surface'
              }`}
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-canvas text-charcoal flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between h-12 border-b border-line pb-4">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] uppercase text-ink">
              {brand.name}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-charcoal hover:text-accent cursor-pointer"
            >
              <X className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>

          <nav className="py-8 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'home' })}
              className="min-h-[48px] text-left font-serif text-2xl font-medium text-ink hover:text-accent transition-colors py-2 border-b border-line/60 cursor-pointer"
            >
              Home
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleNavClick({ page: 'category', slug: cat.slug })}
                className="min-h-[48px] text-left font-serif text-2xl font-medium text-ink hover:text-accent transition-colors py-2 border-b border-line/60 cursor-pointer"
              >
                {cat.name}
              </button>
            ))}
            <button
              type="button"
              onClick={handleAboutScroll}
              className="min-h-[48px] text-left font-serif text-2xl font-medium text-ink hover:text-accent transition-colors py-2 border-b border-line/60 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleNavClick({ page: 'contact' })}
              className="min-h-[48px] text-left font-serif text-2xl font-medium text-ink hover:text-accent transition-colors py-2 border-b border-line/60 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <div className="space-y-3 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full min-h-[48px] px-6 py-3 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Shopping Bag ({cartCount})</span>
            </button>

            {enableWishlist && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWishlist();
                }}
                className="w-full min-h-[48px] px-6 py-3 bg-paper border border-accent text-accent text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                <span>Saved Wishlist ({wishlistCount})</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
