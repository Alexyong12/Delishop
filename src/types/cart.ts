import type { Product } from "./product";

export type CartItem = {
      product: Product;
      qty: number;
};

export type CartContextType = {
      cart: CartItem[];
      addToCart: (product: Product) => void;
      incrementQty: (product: Product) => void;
      decrementQty: (product: Product) => void;
      removeFromCart: (id: number) => void;
      clearCart: () => void;
      cartCount: number;
      totalPrice: number;
};