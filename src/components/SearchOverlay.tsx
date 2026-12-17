import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { StoreConfig, ActiveRoute } from '../types/store';
import { ResponsiveImage } from './ResponsiveImage';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  config: StoreConfig;
  onNavigate: (route: ActiveRoute, searchTerm?: string) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  config,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return config.products.slice(0, 4);
    return config.products.filter((p) => {
      const hay = `${p.name} ${p.shortDescription} ${p.description} ${p.material || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, config.products]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ page: 'category', slug: 'all' }, query.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Products"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-canvas border border-line rounded-[6px] shadow-2xl overflow-hidden"
      >
        <form
          onSubmit={handleSubmit}
          className="p-4 bg-surface border-b border-line flex items-center gap-3"
        >
          <Search className="w-5 h-5 text-accent shrink-0" />
          <label htmlFor="global-search-input" className="sr-only">
            Search garments
          </label>
          <input
            id="global-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kurtas, sarees, linen, tailoring..."
            autoFocus
            className="flex-1 bg-transparent text-base text-ink placeholder:text-muted outline-hidden"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-accent text-white text-xs uppercase tracking-[0.14em] font-semibold rounded-[4px] cursor-pointer"
          >
            Search
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted hover:text-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] text-muted px-1 pb-1">
            {query.trim() ? `Matches (${results.length})` : 'Suggested Pieces'}
          </p>

          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">
              No garments found matching “{query}”.
            </p>
          ) : (
            results.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onNavigate({ page: 'product', slug: product.slug });
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full p-2.5 bg-paper hover:bg-surface border border-line rounded-[4px] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 aspect-[3/4] rounded-[4px] overflow-hidden bg-surface shrink-0">
                    <ResponsiveImage
                      src={product.images[0]}
                      alt={product.name}
                      aspectClass="aspect-[3/4]"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-serif text-base font-semibold text-ink truncate">
                      {product.name}
                    </h4>
                    <span className="text-xs text-muted tabular-nums">
                      {config.settings.currencySymbol}
                      {product.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-muted shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
