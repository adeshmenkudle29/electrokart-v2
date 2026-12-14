"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CartItem {
  id: string;
  sku: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
  weightGrams?: number;
}

export interface WishlistItem {
  id: string;
  sku: string;
  name: string;
  price: number;
  image_url: string;
  inStock: boolean;
  addedOn: string;
}

interface ShopContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  addToWishlist: (item: { id: string; sku: string; name: string; price: number; image_url: string }) => void;
  removeFromWishlist: (id: string) => void;
  clearWishlist: () => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  wishlistCount: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load persistence
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("ek_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("ek_wishlist");
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      } else {
        // Initial mock items matching reference image
        const defaults: WishlistItem[] = [
          {
            id: "wl-1",
            sku: "EK-DYS-30A",
            name: "DYS SimonK 30A Brushless Speed Controller ESC For Drone (Quadcopter)- (Original)",
            price: 930.0,
            image_url: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=300&auto=format&fit=crop&q=80",
            inStock: false,
            addedOn: "Oct 14, 2026",
          },
          {
            id: "wl-2",
            sku: "EK-DYS-BLHELI",
            name: "DYS 30Amp Mini Opto BLHeli Multi-Rotor Electronic Speed Controller SN30A",
            price: 1564.0,
            image_url: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=300&auto=format&fit=crop&q=80",
            inStock: false,
            addedOn: "Oct 14, 2026",
          },
          {
            id: "wl-3",
            sku: "EK-STD-30A",
            name: "Standard 30A BLDC ESC Electronic Speed Controller with Connector",
            price: 399.0,
            image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&auto=format&fit=crop&q=80",
            inStock: true,
            addedOn: "Oct 14, 2026",
          },
          {
            id: "wl-4",
            sku: "EK-SIMONK-30A-C",
            name: "SimonK 30A BLDC ESC Electronic Speed Controller with Connectors",
            price: 319.0,
            image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&auto=format&fit=crop&q=80",
            inStock: true,
            addedOn: "Oct 14, 2026",
          },
          {
            id: "wl-5",
            sku: "EK-EMAX-12A",
            name: "Emax BLHeli Series 12A ESC with Oneshot (Original)",
            price: 929.0,
            image_url: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=300&auto=format&fit=crop&q=80",
            inStock: true,
            addedOn: "Oct 14, 2026",
          },
        ];
        setWishlist(defaults);
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    localStorage.setItem("ek_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("ek_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { ...item, quantity, weightGrams: 80 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const addToWishlist = (item: { id: string; sku: string; name: string; price: number; image_url: string }) => {
    setWishlist((prev) => {
      if (prev.some((w) => w.id === item.id)) return prev;
      return [
        {
          ...item,
          inStock: true,
          addedOn: "Oct 14, 2026",
        },
        ...prev,
      ];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((w) => w.id !== id));
  };

  const clearWishlist = () => setWishlist([]);
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
        clearCart,
        cartCount,
        cartSubtotal,
        wishlistCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}