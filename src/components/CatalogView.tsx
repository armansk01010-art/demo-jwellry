import React, { useState, useMemo, useEffect } from 'react';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { StoreConfig, ProductConfig, ActiveRoute } from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogViewProps {
  config: StoreConfig;
  categorySlug: string;
  initialSearchQuery?: string;
  wishlistIds: number[];
  onNavigate: (route: ActiveRoute) => void;
  onQuickAdd: (product: ProductConfig) => void;
  onToggleWishlist: (productId: number) => void;
  onClearInitialSearch?: () => void;
}

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export const CatalogView: React.FC<CatalogViewProps> = ({
  config,
  categorySlug,
  initialSearchQuery = '',
  wishlistIds,
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
  onClearInitialSearch,
}) => {
  const { categories, products, settings } = config;

  const activeCategory = categories.find((c) => c.slug === categorySlug);

  // Max price across catalog
  const maxCatalogPrice = useMemo(() => {
    const prices = products.map((p) => p.price);
    return prices.length > 0 ? Math.max(...prices) : 20000;
  }, [products]);

  const [selectedCategories, setSelectedCategories] = useState<number[]>(() =>
    activeCategory ? [activeCategory.id] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(maxCatalogPrice);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync category route changes
  useEffect(() => {
    const cat = categories.find((c) => c.slug === categorySlug);
    setSelectedCategories(cat ? [cat.id] : []);
  }, [categorySlug, categories]);

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  // Extract all available sizes & colors from config products
  const allSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes?.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [products]);

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) =>
      p.colors?.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const toggleCategory = (id: number) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
    );
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((item) => item !== colorName)
        : [...prev, colorName]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(maxCatalogPrice);
    setInStockOnly(false);
    setSearchQuery('');
    onClearInitialSearch?.();
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !product.categoryIds.some((cid) => selectedCategories.includes(cid))
      ) {
        return false;
      }

      if (
        selectedSizes.length > 0 &&
        (!product.sizes ||
          !product.sizes.some((s) => selectedSizes.includes(s)))
      ) {
        return false;
      }

      if (
        selectedColors.length > 0 &&
        (!product.colors ||
          !product.colors.some((c) => selectedColors.includes(c.name)))
      ) {
        return false;
      }

      if (product.price > maxPrice) {
        return false;
      }

      if (inStockOnly && !product.inStock) {
        return false;
      }

      if (q) {
        const hay = `${product.name} ${product.shortDescription} ${product.description} ${product.material || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') {
        return Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival));
      }
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }, [
    products,
    selectedCategories,
    selectedSizes,
    selectedColors,
    maxPrice,
    inStockOnly,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    (inStockOnly ? 1 : 0) +
    (maxPrice < maxCatalogPrice ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const FilterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-line">
        <span className="text-xs uppercase tracking-[0.18em] font-semibold text-ink">
          Refine Selection
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-xs text-accent hover:underline font-medium cursor-pointer"
          >
            Clear All ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Keyword Filter */}
      <div>
        <label
          htmlFor="catalog-search-input"
          className="block text-xs uppercase tracking-[0.14em] font-semibold text-ink mb-2"
        >
          Search Keywords
        </label>
        <input
          id="catalog-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search apparel, fabric..."
          className="w-full min-h-[40px] px-3 py-2 bg-paper border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden"
        />
      </div>

      {/* Categories Filter */}
      <div>
        <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-ink font-sans mb-3">
          Categories
        </h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2.5 text-sm text-charcoal cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
                className="w-4 h-4 accent-accent rounded-[2px]"
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes Filter */}
      {allSizes.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-ink font-sans mb-3">
            Size
          </h3>
          <div className="flex flex-wrap gap-2">
            {allSizes.map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleSize(size)}
                  className={`min-w-[42px] min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer ${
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

      {/* Color Swatches Filter */}
      {allColors.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-ink font-sans mb-3">
            Color
          </h3>
          <div className="flex flex-wrap gap-2">
            {allColors.map((color) => {
              const active = selectedColors.includes(color.name);
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => toggleColor(color.name)}
                  title={color.name}
                  className={`inline-flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-[4px] border transition-colors cursor-pointer ${
                    active
                      ? 'border-accent bg-surface font-semibold text-ink'
                      : 'border-line bg-paper text-charcoal hover:border-accent'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <label
            htmlFor="price-range-slider"
            className="uppercase tracking-[0.14em] font-semibold text-ink"
          >
            Max Price
          </label>
          <span className="font-semibold text-ink tabular-nums">
            {settings.currencySymbol}
            {maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min={500}
          max={maxCatalogPrice}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-accent cursor-pointer"
        />
      </div>

      {/* Availability */}
      <div>
        <label className="flex items-center gap-2.5 text-sm text-charcoal cursor-pointer select-none">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 accent-accent"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pt-20 pb-20 bg-canvas min-h-[75vh]">
      {/* Top Category Header Banner */}
      <div className="bg-surface border-b border-line py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted mb-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="hover:text-accent cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-charcoal font-medium">
              {activeCategory ? activeCategory.name : 'All Apparel'}
            </span>
          </nav>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            {activeCategory ? activeCategory.name : 'All Apparel'}
          </h1>
          {activeCategory?.description && (
            <p className="text-sm text-muted mt-2 max-w-xl">
              {activeCategory.description}
            </p>
          )}
        </div>
      </div>

      {/* Main Catalog Container */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        {/* Top Toolbar (Mobile Filter Toggle + Result Count + Sort) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-line">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden min-h-[40px] px-4 py-2 bg-paper border border-line rounded-[4px] text-xs uppercase tracking-[0.14em] font-semibold text-charcoal inline-flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
            </button>

            <span className="text-sm text-muted tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="catalog-sort"
              className="text-xs uppercase tracking-[0.14em] text-muted"
            >
              Sort
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] px-3 py-1.5 bg-paper border border-line focus:border-accent rounded-[4px] text-sm text-charcoal outline-hidden cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Mobile Collapsible Filter Panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden mb-8 p-5 bg-surface border border-line rounded-[6px]">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1 text-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterPanelContent}
          </div>
        )}

        {/* 12-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3">
            {FilterPanelContent}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="p-12 bg-surface border border-line rounded-[6px] text-center space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  No garments match your current selection
                </h2>
                <p className="text-sm text-muted max-w-md mx-auto">
                  Try clearing one or more filters or broadening your price range to see available pieces.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="min-h-[44px] px-6 py-2.5 bg-accent hover:bg-accent-dark text-white text-xs uppercase tracking-[0.16em] font-semibold rounded-[4px] cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
