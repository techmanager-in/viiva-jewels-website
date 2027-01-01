import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductVariant, PRODUCTS_BY_HANDLE } from '../data/catalog';

export interface CartItem {
  key: string;
  productHandle: string;
  title: string;
  variantTitle: string;
  sku: string;
  price: number;
  compareAtPrice: number;
  image: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, variant?: ProductVariant, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  wishlist: string[];
  toggleWishlist: (handle: string) => void;
  isWishlisted: (handle: string) => boolean;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  recentlyViewed: string[];
  addRecentlyViewed: (handle: string) => void;

  isMetalRatesOpen: boolean;
  setIsMetalRatesOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  isWelcomeOpen: boolean;
  setIsWelcomeOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('yoou_cart_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('yoou_wishlist_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('yoou_recent_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['leaf-grace-9kt-casual-gold-ring', 'cherished-bond-9kt-gold-mangalsutra'];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMetalRatesOpen, setIsMetalRatesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(() => {
    try {
      return !sessionStorage.getItem('yoou_welcome_dismissed');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('yoou_cart_v1', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('yoou_wishlist_v1', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('yoou_recent_v1', JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed]);

  const addToCart = (product: Product, variant?: ProductVariant, qty = 1) => {
    const v = variant || product.variants[0];
    if (!v) return;
    const key = `${product.handle}__${v.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productHandle: product.handle,
          title: product.title,
          variantTitle: v.title,
          sku: v.sku,
          price: v.price,
          compareAtPrice: v.compareAtPrice,
          image: product.images[0] || '',
          quantity: qty,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (handle: string) => {
    setWishlist((prev) =>
      prev.includes(handle) ? prev.filter((h) => h !== handle) : [...prev, handle]
    );
  };

  const isWishlisted = (handle: string) => wishlist.includes(handle);

  const addRecentlyViewed = (handle: string) => {
    if (!PRODUCTS_BY_HANDLE.has(handle)) return;
    setRecentlyViewed((prev) => [handle, ...prev.filter((h) => h !== handle)].slice(0, 10));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isWishlistOpen,
        setIsWishlistOpen,
        recentlyViewed,
        addRecentlyViewed,
        isMetalRatesOpen,
        setIsMetalRatesOpen,
        isSearchOpen,
        setIsSearchOpen,
        isChatOpen,
        setIsChatOpen,
        isWelcomeOpen,
        setIsWelcomeOpen,
        isAccountOpen,
        setIsAccountOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
