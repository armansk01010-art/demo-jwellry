import React, { useState, useEffect } from 'react';
import { ChevronRight, Heart, ShoppingBag, Ruler, X, ZoomIn } from 'lucide-react';
import { StoreConfig, ProductConfig, ActiveRoute } from '../types/store';
import { ResponsiveImage } from './ResponsiveImage';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  config: StoreConfig;
  productSlug: string;
  wishlistIds: number[];
  onNavigate: (route: ActiveRoute) => void;
  onAddToCart: (
    product: ProductConfig,
    quantity: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  onQuickAdd: (product: ProductConfig) => void;
  onToggleWishlist: (productId: number) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  config,
  productSlug,
  wishlistIds,
  onNavigate,
  onAddToCart,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const { brand, categories, products, settings } = config;
  const product = products.find((p) => p.slug === productSlug) || products[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.sizes?.[0]
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.colors?.[0]?.name
  );
  const [activeTab, setActiveTab] = useState<'description' | 'care' | 'reviews'>(
    'description'
  );
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  // Reset selections when navigating between products
  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedSize(product?.sizes?.[0]);
    setSelectedColor(product?.colors?.[0]?.name);
    setActiveTab('description');
  }, [product?.id]);

  // Inject Schema.org JSON-LD Product structured data for SEO
  useEffect(() => {
    if (!product) return;
    const scriptId = 'product-jsonld-seo';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      brand: {
        '@type': 'Brand',
        name: brand.name,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: product.currency || 'INR',
        price: product.price,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      },
    };
    script.textContent = JSON.stringify(structuredData);

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [product, brand.name]);

  if (!product) {
    return null;
  }

  const primaryCategory = categories.find((c) =>
    product.categoryIds.includes(c.id)
  );

  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.categoryIds.some((cid) => product.categoryIds.includes(cid))
    )
    .slice(0, 3);

  const isWishlisted = wishlistIds.includes(product.id);
  const currentImage = product.images[activeImageIndex] || product.images[0];

  return (
    <div className="pt-20 pb-20 bg-canvas min-h-[80vh]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs text-muted mb-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-accent cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          {primaryCategory && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'category', slug: primaryCategory.slug })
                }
                className="hover:text-accent cursor-pointer"
              >
                {primaryCategory.name}
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
            </>
          )}
          <span className="text-charcoal font-medium">{product.name}</span>
        </nav>

        {/* Main Product 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Image Carousel / Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[3/4] w-full rounded-[6px] overflow-hidden bg-surface border border-line group">
              <ResponsiveImage
                src={currentImage}
                alt={product.name}
                eager
                aspectClass="aspect-[3/4]"
                className="w-full h-full object-cover cursor-zoom-in"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute bottom-4 right-4 min-w-[40px] min-h-[40px] px-3 py-2 bg-paper/90 hover:bg-paper text-ink rounded-[4px] border border-line flex items-center gap-1.5 text-xs font-medium shadow-xs cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
                <span>Zoom</span>
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 aspect-[3/4] rounded-[4px] overflow-hidden border transition-all shrink-0 cursor-pointer ${
                      idx === activeImageIndex
                        ? 'border-accent ring-1 ring-accent'
                        : 'border-line opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResponsiveImage
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      aspectClass="aspect-[3/4]"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-3 pb-5 border-b border-line">
              {settings.showStock && (
                <p
                  className={`text-xs uppercase tracking-[0.16em] font-semibold ${
                    product.inStock ? 'text-charcoal' : 'text-red-700'
                  }`}
                >
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </p>
              )}

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
                {product.name}
              </h1>

              {/* Pricing */}
              <div className="flex items-baseline gap-3 pt-1 tabular-nums">
                <span
                  className={`text-2xl font-semibold ${
                    product.oldPrice ? 'text-accent' : 'text-ink'
                  }`}
                >
                  {settings.currencySymbol}
                  {product.price.toLocaleString('en-IN')}
                </span>
                {product.oldPrice && product.oldPrice > product.price && (
                  <span className="text-base text-muted line-through">
                    {settings.currencySymbol}
                    {product.oldPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {product.shortDescription && (
                <p className="text-sm text-muted leading-relaxed">
                  {product.shortDescription}
                </p>
              )}
            </div>

            {/* Color Swatches (only if supplied in data) */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2.5">
                <span className="block text-xs uppercase tracking-[0.16em] font-semibold text-ink">
                  Color: <span className="text-muted font-normal">{selectedColor}</span>
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        aria-label={`Select color ${c.name}`}
                        className={`min-h-[40px] px-3 py-1.5 rounded-[4px] border inline-flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-accent bg-surface text-ink'
                            : 'border-line bg-paper text-charcoal hover:border-accent'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector (only if supplied in data) */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold text-ink">
                    Your Size
                  </span>
                  {settings.sizeChart && settings.sizeChart.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSizeChartOpen(true)}
                      className="text-xs text-accent hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[48px] min-h-[44px] px-3 py-2 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-accent text-white border-accent'
                            : 'bg-paper text-charcoal border-line hover:border-accent'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Add to Cart + Wishlist */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  onAddToCart(product, 1, selectedSize, selectedColor)
                }
                className="flex-1 min-h-[48px] px-6 py-3 bg-accent hover:bg-accent-dark disabled:bg-muted/40 disabled:cursor-not-allowed text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>

              {settings.enableWishlist && (
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`min-w-[48px] min-h-[48px] flex items-center justify-center rounded-[4px] border transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-accent border-accent text-white'
                      : 'bg-paper border-line text-charcoal hover:border-accent hover:text-accent'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
                </button>
              )}
            </div>

            {/* Shipping / Return Notes (only shown if supplied in config) */}
            {(settings.shippingNote || settings.returnPolicyNote) && (
              <div className="p-4 bg-surface border border-line rounded-[6px] space-y-1.5 text-xs text-muted">
                {settings.shippingNote && <p>{settings.shippingNote}</p>}
                {settings.returnPolicyNote && <p>{settings.returnPolicyNote}</p>}
              </div>
            )}

            {/* Underlined Tabs: Description / Material & Care / Reviews */}
            <div className="pt-4">
              <div className="flex items-center gap-6 border-b border-line">
                <button
                  type="button"
                  onClick={() => setActiveTab('description')}
                  className={`pb-2.5 text-xs uppercase tracking-[0.16em] font-semibold border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'description'
                      ? 'border-accent text-ink'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  Description
                </button>
                {(product.material || product.care) && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('care')}
                    className={`pb-2.5 text-xs uppercase tracking-[0.16em] font-semibold border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'care'
                        ? 'border-accent text-ink'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    Material &amp; Care
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-2.5 text-xs uppercase tracking-[0.16em] font-semibold border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'reviews'
                      ? 'border-accent text-ink'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  Reviews ({product.reviews?.length || 0})
                </button>
              </div>

              <div className="pt-4 text-sm text-charcoal leading-relaxed">
                {activeTab === 'description' && <p>{product.description}</p>}

                {activeTab === 'care' && (
                  <div className="space-y-2">
                    {product.material && (
                      <p>
                        <strong className="text-ink">Composition:</strong>{' '}
                        {product.material}
                      </p>
                    )}
                    {product.care && (
                      <p>
                        <strong className="text-ink">Care:</strong> {product.care}
                      </p>
                    )}
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div>
                    {!product.reviews || product.reviews.length === 0 ? (
                      <p className="text-muted">No reviews yet.</p>
                    ) : (
                      <div className="space-y-4">
                        {product.reviews.map((rev, idx) => (
                          <div
                            key={idx}
                            className="pb-3 border-b border-line/70 last:border-b-0"
                          >
                            <div className="flex items-center justify-between text-xs text-muted mb-1">
                              <strong className="text-ink">{rev.name}</strong>
                              <span>{rev.rating} / 5</span>
                            </div>
                            <p className="text-sm text-charcoal">{rev.comment}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="heading-related"
            className="mt-20 pt-14 border-t border-line"
          >
            <h2
              id="heading-related"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink mb-8"
            >
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  currencySymbol={settings.currencySymbol}
                  enableWishlist={settings.enableWishlist}
                  isWishlisted={wishlistIds.includes(rel.id)}
                  onSelectProduct={(slug) => {
                    onNavigate({ page: 'product', slug });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onQuickAdd={onQuickAdd}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Chart Modal */}
      {sizeChartOpen && settings.sizeChart && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
          onClick={() => setSizeChartOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-paper max-w-lg w-full rounded-[6px] border border-line p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                Garment Size Guide
              </h3>
              <button
                type="button"
                onClick={() => setSizeChartOpen(false)}
                aria-label="Close size guide"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted hover:text-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-line text-xs uppercase tracking-[0.14em] text-muted">
                    <th className="py-2.5 pr-4">Size</th>
                    <th className="py-2.5 pr-4">Chest</th>
                    <th className="py-2.5 pr-4">Waist</th>
                    <th className="py-2.5">Length</th>
                  </tr>
                </thead>
                <tbody>
                  {settings.sizeChart.map((row) => (
                    <tr key={row.size} className="border-b border-line/60 last:border-b-0">
                      <td className="py-2.5 pr-4 font-semibold text-ink">{row.size}</td>
                      <td className="py-2.5 pr-4 text-charcoal">{row.chest}</td>
                      <td className="py-2.5 pr-4 text-charcoal">{row.waist}</td>
                      <td className="py-2.5 text-charcoal">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Image Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-accent cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={currentImage}
            alt={product.name}
            className="max-h-[88vh] w-auto object-contain rounded-[4px]"
          />
        </div>
      )}
    </div>
  );
};
