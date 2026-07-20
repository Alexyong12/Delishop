"use client";
import React, { useState,useContext,createContext,} from "react";

// PRODUCT TYPE
type Product = {
      id: number;
      name?: string;
      slug?: string;
      price: number;
      image?:string;
      categoryId: number;
      type?: string;
      isSale: boolean;
      isOrganic: boolean;
      description?: string;
};
// CART ITEM TYPE
type CartItem = {
      product: Product;
      qty: number;
};

// CONTEXT TYPE
type CartContextType = {
      cart: CartItem[];
      addToCart: (product: Product) => void;
      incrementQty: (id: number) => void;
      decrementQty:(id: number) => void;
      removeCart:(id:number)=> void;
      clearCart:() => void;
      totalPrice: number;
      counterCart: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export default function CartProvider({children,}: {children: React.ReactNode;}) {
      const [cart, setCart] = useState<CartItem[]>([]);
      //add to cart
      const addToCart = (product: Product) => {
            setCart((prev) => {
                  const exists = prev.find(
                        (item) => item.product.id === product.id
                  );

                  if (exists) {
                        return prev.map((item) =>
                              item.product.id === product.id
                                    ? { ...item, qty: item.qty + 1 }
                                    : item
                        );
                  }

                  return [...prev, { product, qty: 1 }];
            });
      };
      //qty increment
      const incrementQty = (id: number) => {
            setCart((prev) =>
                  prev.map((item) =>
                        item.product.id === id
                              ? { ...item, qty: item.qty + 1 }
                              : item
                  )
            );
      };
      //decrement qty
      const decrementQty = (id: number) => {
            setCart((prev) =>
                  prev.map((item) => item.product.id === id && item.qty > 1
                        ? { ...item, qty: item.qty - 1 }
                        : item
                  )
                  //.filter((item) => item.qty > 0)
            );
      };

      //clear cart
      const clearCart=()=>{
            setCart([]);
      };
      //counter cart
      const counterCart = cart.reduce((total, item) =>{
            return total + item.qty;
      },0);
      //total price
      const totalPrice = cart.reduce((total, item)=>{
            return total + item.product.price * item.qty;
      },0);

      //remove cart
      const removeCart=(id:number)=>{
            setCart(prev => prev.filter((item)=> item.product.id !== id))
      };

      return (
            <CartContext.Provider value={{ 
                  removeCart,cart, addToCart,
                  incrementQty,decrementQty,clearCart,counterCart,totalPrice 
            }}>
                  {children}
            </CartContext.Provider>
      );
}

// CUSTOM HOOK
export const useCart = () => {
      const context = useContext(CartContext);
      if (!context) {
            throw new Error(
                  "useCart must be used within CartProvider"
            );
      }
      return context;
};