import React, { useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { ProductConfig } from '../types/store';
import { ResponsiveImage } from './ResponsiveImage';

interface ProductCardProps {
  product: ProductConfig;
  currencySymbol: string;
  enableWishlist: boolean;
  isWishlisted: boolean;
  onSelectProduct: (slug: string) => void;
  onQuickAdd: (product: ProductConfig) => void;
  onToggleWishlist: (productId: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currencySymbol,
  enableWishlist,
  isWishlisted,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const [hovered, setHovered] = useState(false);

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || primaryImage;
  const activeImage = hovered ? secondaryImage : primaryImage;

  return (
    <article
      className="group bg-paper border border-line rounded-[6px] overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col justify-between"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div
        onClick={() => onSelectProduct(product.slug)}
        className="relative aspect-[3/4] w-full overflow-hidden bg-surface cursor-pointer"
      >
        <ResponsiveImage
          src={activeImage}
          alt={product.name}
          aspectClass="aspect-[3/4]"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Stock Status Indicator (only shown when out of stock) */}
        {!product.inStock && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-ink/85 text-white text-[11px] uppercase tracking-[0.14em] font-medium rounded-[2px]">
            Out of Stock
          </span>
        )}

        {/* Wishlist Toggle */}
        {enableWishlist && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={`absolute top-3 right-3 min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-accent text-white shadow-xs'
                : 'bg-paper/90 text-charcoal hover:text-accent'
            }`}
          >
            <Heart
              className={`w-4 h-4 stroke-[1.6] ${
                isWishlisted ? 'fill-white text-white' : ''
              }`}
            />
          </button>
        )}

        {/* Quick Add on Hover (Desktop) */}
        {product.inStock && (
          <div className="hidden md:flex absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              className="w-full min-h-[40px] py-2 px-4 bg-paper/95 hover:bg-accent text-ink hover:text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] border border-line hover:border-accent transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.6]" />
              <span>Quick Add</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelectProduct(product.slug)}
          className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
        >
          <h3 className="font-serif text-lg font-semibold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </h3>
          {product.shortDescription && (
            <p className="text-xs text-muted mt-0.5 line-clamp-1">
              {product.shortDescription}
            </p>
          )}
        </button>

        <div className="pt-2 border-t border-line/60 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span
              className={`text-base font-semibold ${
                product.oldPrice ? 'text-accent' : 'text-ink'
              }`}
            >
              {currencySymbol}
              {product.price.toLocaleString('en-IN')}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-xs text-muted line-through">
                {currencySymbol}
                {product.oldPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {product.inStock && (
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="md:hidden min-h-[36px] px-3 py-1.5 bg-surface hover:bg-accent text-charcoal hover:text-white text-[11px] uppercase tracking-[0.14em] font-semibold rounded-[4px] transition-colors cursor-pointer"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
