// AddToCartButton.tsx
"use client";

type Products={
      product: any,
      className?: string;
      title?: string;
};
import { useCart } from "@/context/cart.context";
import toast from "react-hot-toast";
export default function AddToCartButton({ product,className,title }: Products) {
      const { cart,addToCart } = useCart();
      console.log(cart)
      return (
            <button className={`w-10 h-10 bg-green-200 flex justify-center items-center font-medium text-[18px] cursor-pointer ${className}`} 
            onClick={
                  () => {toast.success("Add Cart Success")
                        addToCart(product)}
            }>
                  {title}
            </button>
      );
};