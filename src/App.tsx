/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShoppingBag } from 'lucide-react';
import { storeConfig } from './config/storeConfig';
import { ActiveRoute, CartItem, ProductConfig } from './types/store';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { CartCheckoutModal } from './components/CartCheckoutModal';
import { SearchOverlay } from './components/SearchOverlay';
import { WishlistModal } from './components/WishlistModal';

function parseHashRoute(): ActiveRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { page: 'home' };
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'category' && parts[1]) {
    return { page: 'category', slug: parts[1] };
  }
  if (parts[0] === 'product' && parts[1]) {
    return { page: 'product', slug: parts[1] };
  }
  if (parts[0] === 'contact') {
    return { page: 'contact' };
  }
  return { page: 'home' };
}

function routeToHash(route: ActiveRoute): string {
  if (route.page === 'home') return '#/';
  if (route.page === 'category') return `#/category/${route.slug}`;
  if (route.page === 'product') return `#/product/${route.slug}`;
  if (route.page === 'contact') return '#/contact';
  return '#/';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(parseHashRoute);
  const [searchTerm, setSearchTerm] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('store_template_cart');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('store_template_wishlist');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Sync browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActiveRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title dynamically from storeConfig + active route
  useEffect(() => {
    const { brand, categories, products } = storeConfig;
    if (activeRoute.page === 'home') {
      document.title = `${brand.name} | ${brand.tagline}`;
    } else if (activeRoute.page === 'category') {
      const cat = categories.find((c) => c.slug === activeRoute.slug);
      document.title = `${brand.name} | ${cat ? cat.name : 'All Apparel'}`;
    } else if (activeRoute.page === 'product') {
      const prod = products.find((p) => p.slug === activeRoute.slug);
      document.title = `${prod ? prod.name : 'Product'} | ${brand.name}`;
    } else if (activeRoute.page === 'contact') {
      document.title = `Contact | ${brand.name}`;
    }
  }, [activeRoute]);

  useEffect(() => {
    try {
      localStorage.setItem('store_template_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('store_template_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  const navigate = (route: ActiveRoute, nextSearchTerm?: string) => {
    if (nextSearchTerm !== undefined) {
      setSearchTerm(nextSearchTerm);
    }
    const targetHash = routeToHash(route);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActiveRoute(route);
  };

  const handleAddToCart = (
    product: ProductConfig,
    quantity = 1,
    selectedSize?: string,
    selectedColor?: string
  ) => {
    if (!product.inStock) return;
    const sizeToUse = selectedSize ?? product.sizes?.[0];
    const colorToUse = selectedColor ?? product.colors?.[0]?.name;

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === sizeToUse &&
          item.selectedColor === colorToUse
      );
      if (existingIdx !== -1) {
        return prev.map((item, i) =>
          i === existingIdx
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          quantity,
          selectedSize: sizeToUse,
          selectedColor: colorToUse,
        },
      ];
    });

    setCartOpen(true);
  };

  const handleUpdateQty = (index: number, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCart((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleToggleWishlist = (productId: number) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = storeConfig.products.filter((p) =>
    wishlistIds.includes(p.id)
  );

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-charcoal selection:bg-accent selection:text-white">
      {/* Global Header + Navigation */}
      <Navbar
        brand={storeConfig.brand}
        categories={storeConfig.categories}
        activeRoute={activeRoute}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        enableWishlist={storeConfig.settings.enableWishlist}
        onNavigate={(route) => navigate(route)}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      {/* Main Page View */}
      <main className="flex-1">
        {activeRoute.page === 'home' && (
          <HomeView
            config={storeConfig}
            wishlistIds={wishlistIds}
            onNavigate={(route) => navigate(route)}
            onQuickAdd={(prod) => handleAddToCart(prod, 1)}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeRoute.page === 'category' && (
          <CatalogView
            config={storeConfig}
            categorySlug={activeRoute.slug}
            initialSearchQuery={searchTerm}
            wishlistIds={wishlistIds}
            onNavigate={(route) => navigate(route)}
            onQuickAdd={(prod) => handleAddToCart(prod, 1)}
            onToggleWishlist={handleToggleWishlist}
            onClearInitialSearch={() => setSearchTerm('')}
          />
        )}

        {activeRoute.page === 'product' && (
          <ProductDetailView
            config={storeConfig}
            productSlug={activeRoute.slug}
            wishlistIds={wishlistIds}
            onNavigate={(route) => navigate(route)}
            onAddToCart={handleAddToCart}
            onQuickAdd={(prod) => handleAddToCart(prod, 1)}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeRoute.page === 'contact' && (
          <ContactView
            config={storeConfig}
            onNavigate={(route) => navigate(route)}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        config={storeConfig}
        onNavigate={(route) => navigate(route)}
      />

      {/* Subtle Fixed Mobile "View Cart" Bar when items are in bag */}
      {cartCount > 0 && !cartOpen && (
        <div className="md:hidden fixed bottom-4 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="w-full min-h-[46px] px-5 py-2.5 bg-ink/95 text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-[4px] shadow-lg flex items-center justify-between cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-accent" />
              <span>View Bag ({cartCount})</span>
            </span>
            <span className="tabular-nums text-accent">
              {storeConfig.settings.currencySymbol}
              {cart
                .reduce((s, i) => s + i.product.price * i.quantity, 0)
                .toLocaleString('en-IN')}
            </span>
          </button>
        </div>
      )}

      {/* Floating Modals & Overlays */}
      <CartCheckoutModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        currencySymbol={storeConfig.settings.currencySymbol}
        acceptedPayments={storeConfig.settings.acceptedPayments}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        config={storeConfig}
        onNavigate={(route, q) => navigate(route, q)}
      />

      {storeConfig.settings.enableWishlist && (
        <WishlistModal
          isOpen={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          products={wishlistProducts}
          currencySymbol={storeConfig.settings.currencySymbol}
          onRemove={handleToggleWishlist}
          onMoveToCart={(prod) => {
            handleAddToCart(prod, 1);
            setWishlistOpen(false);
          }}
          onSelectProduct={(slug) => {
            navigate({ page: 'product', slug });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
}
