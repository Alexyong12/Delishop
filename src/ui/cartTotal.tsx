"use client";
import { useCart } from "@/context/cart.context";
export default function CartTotal() {
      const {totalPrice,counterCart} = useCart();
      //call total and counter from folder context --> cart context.tsx
      return (
            <div className="flex flex-col">
                  <div className={"flex flex-row"}>
                        <h1 className="text-[18px] font-medium">
                              Total:
                        </h1>
                        <p className="text-green-500 font-medium ps-2">
                              ${totalPrice.toFixed(2)}
                        </p>
                  </div>
                  <p className="text-sm text-black/50">
                        Items: {counterCart}
                  </p>
            </div>
      );
}