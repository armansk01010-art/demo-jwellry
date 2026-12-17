import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { ProductConfig } from '../types/store';
import { ResponsiveImage } from './ResponsiveImage';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductConfig[];
  currencySymbol: string;
  onRemove: (productId: number) => void;
  onMoveToCart: (product: ProductConfig) => void;
  onSelectProduct: (slug: string) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  products,
  currencySymbol,
  onRemove,
  onMoveToCart,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-canvas h-full shadow-2xl border-l border-line flex flex-col justify-between"
      >
        <div className="p-5 bg-surface border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-accent" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              Wishlist ({products.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted hover:text-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-surface border border-line flex items-center justify-center text-muted">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                No saved garments yet
              </h3>
              <p className="text-xs text-muted max-w-xs">
                Tap the heart icon on any piece to save it here for quick comparison.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 p-3 bg-paper border border-line rounded-[6px] items-center"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectProduct(product.slug);
                    onClose();
                  }}
                  className="w-16 aspect-[3/4] rounded-[4px] overflow-hidden bg-surface shrink-0 cursor-pointer"
                >
                  <ResponsiveImage
                    src={product.images[0]}
                    alt={product.name}
                    aspectClass="aspect-[3/4]"
                    className="w-full h-full object-cover"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product.slug);
                      onClose();
                    }}
                    className="text-left font-serif text-base font-semibold text-ink hover:text-accent truncate block w-full cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <p className="text-sm font-semibold text-ink mt-1 tabular-nums">
                    {currencySymbol}
                    {product.price.toLocaleString('en-IN')}
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => onMoveToCart(product)}
                      className="px-3 py-1.5 bg-accent hover:bg-accent-dark disabled:bg-muted/40 text-white text-[11px] uppercase tracking-[0.14em] font-semibold rounded-[4px] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{product.inStock ? 'Add to Bag' : 'Out of Stock'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="p-1.5 text-muted hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
