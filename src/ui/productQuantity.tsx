"use client";
import { useCart } from "@/context/cart.context";

type Product = {
      id: number;
      refId: string;
      name: string;
      nameLocal: string;
      image: string;
      price: number;
      categoryId: number;
      isSale: boolean;
      isOrganic: boolean;
      stock: number;
}
export default function ProductQuantity({product}:{product:Product}) {

      const {cart,addToCart,incrementQty,decrementQty,} = useCart();
      const item = cart.find((item) => item.product.id === product.id);
      const qty = item?.qty ?? 0;
      
      return (
            <div className="flex flex-row w-30 rounded-2xl overflow-hidden">

                  <button
                        onClick={() => {
                              if (qty === 0) {
                                    addToCart(product);
                              } else {
                                    incrementQty(product.id);
                              }
                        }}
                        className="w-10 h-10 bg-green-200 flex justify-center items-center font-medium text-[18px]"
                  >
                        +
                  </button>
                  <p className="w-10 h-10 bg-white flex justify-center items-center font-medium text-[18px]">
                        {qty}
                  </p>
                  <button
                        onClick={() => decrementQty(product.id)}
                        className="w-10 h-10 bg-green-600 flex justify-center items-center font-medium text-[18px]"
                  >
                        -
                  </button>
            </div>
      );
}