"use client";
import Link from "next/link";
import { useCart } from "@/context/cart.context";
import { ChevronRight, Minus, Plus, Ticket } from "lucide-react";
import { AiOutlineDelete } from "react-icons/ai";
import toast from "react-hot-toast";

export default function CartPage() {
      const { cart, incrementQty, decrementQty, totalPrice ,removeCart} = useCart();
      // គណនាថ្លៃសេវា និងការបញ្ចុះតម្លៃបន្ថែម (អាចកែសម្រួលតាម Context បើមាន)
      // const deliveryFee = cart.length > 0 ? 2.00 : 0.00;
      // const discountAmount = cart.length > 0 ? 1.50 : 0.00;
      // const grandTotal = Math.max(0, totalPrice + deliveryFee - discountAmount);
      return (
            <div className="w-11/12 mx-auto font-sans antialiased">
                  {/* ================= MAIN CONTENT CONTAINER ================= */}
                  <div className="w-full py-6 md:py-10 mt-10">
                        {cart.length === 0 ? (
                              <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 w-full mx-auto lg:max-w-3xl shadow-sm">
                                    <p className="text-gray-400 mb-4 text-sm">Your cart is currently empty.</p>
                                    <Link href="/shop" className="inline-flex items-center space-x-2 bg-[#609942] text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-[#4B773A] transition">
                                          <span>Go Shopping</span>
                                          <ChevronRight className="w-4 h-4" />
                                    </Link>
                              </div>
                        ) : (
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-2xl mx-auto md:max-w-none">

                                    {/* Left Layout Container: list នៃទំនិញ */}
                                    <div className="md:col-span-2 space-y-4">
                                          {cart.map((item) => (
                                                <div key={item.product.id} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                                                      <div className="flex items-center space-x-4">
                                                            {/* ប៊ូតុងរូបភាពផលិតផល */}
                                                            <div className="w-8 h-8 lg:w-16 lg:h-16 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-50/50 flex-shrink-0 overflow-hidden relative">
                                                                  {item.product.image ? (
                                                                        <img
                                                                              src={item.product.image}
                                                                              alt={item.product.name}
                                                                              
                                                                              className="object-contain p-1"
                                                                        />
                                                                  ) : (
                                                                        <div className="w-8 h-8 opacity-20 bg-current rounded-md" />
                                                                  )} 
                                                            </div>
                                                            <div>
                                                                  <h3 className="font-semibold text-[8px] lg:text-[15px] text-[#1C2E24]">{item.product.name}</h3>
                                                                  <p className="text-[8px] lg:text-xs text-gray-400 mb-1">{item.product.slug || 'No slug'}</p>
                                                                  <p className="font-bold text-[#4B773A]">${Number(item.product.price).toFixed(2)}</p>
                                                            </div>
                                                      </div>

                                                      {/* ប៊ូតុង បន្ថែម បន្ថយ ចំនួនទំនិញ */}
                                                      <div className="flex items-center bg-[#F3F5F2] rounded-lg p-1 space-x-3">
                                                            <button className={"p-1.5 bg-red-500 text-white rounded-md transition hover:bg-red-400 active:scale-95"}
                                                                  onClick={()=> {
                                                                        toast.error("Delete success",{
                                                                              duration:3000
                                                                        })
                                                                        removeCart(item.product.id)
                                                                  }}
                                                            >
                                                                  <AiOutlineDelete size={15} />
                                                            </button>
                                                            <button
                                                                  onClick={() => decrementQty(item.product.id)}
                                                                  className="p-1.5 hover:bg-white rounded-md transition active:scale-95"
                                                            >
                                                                  <Minus className="w-3.5 h-3.5 text-gray-500" />
                                                            </button>
                                                            {/* បង្ហាញ qty ទៅតាម item នីមួយៗជំនួស counterCart */}
                                                            <span className="text-sm font-semibold w-4 text-center">
                                                                  {item.qty || item.qty || 1}
                                                            </span>
                                                            <button
                                                                  onClick={() => incrementQty(item.product.id)}
                                                                  className="p-1.5 bg-[#609942] text-white rounded-md transition hover:bg-[#4B773A] active:scale-95"
                                                            >
                                                                  <Plus className="w-3.5 h-3.5" />
                                                            </button>
                                                      </div>
                                                </div>
                                          ))}
                                    </div>

                                    {/* Right Layout Container: កន្លែងគិតលុយ និង Promo code */}
                                    <div className="space-y-4 md:sticky md:top-24">
                                          {/* Promo Code Card */}
                                          <div className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                                                <div className="flex items-center space-x-3 text-gray-400 w-full">
                                                      <Ticket className="w-5 h-5 flex-shrink-0" />
                                                      <input type="text" placeholder="Add promo code" className="bg-transparent focus:outline-none text-sm text-gray-700 placeholder-gray-400 w-full" />
                                                </div>
                                                <button className="text-sm font-bold text-[#609942] hover:text-[#4B773A] transition px-2">Apply</button>
                                          </div>

                                          {/* លទ្ធផលនៃការគិតលុយ */}
                                          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
                                                <div className="space-y-3 border-b border-gray-100 pb-4 text-sm">
                                                      <div className="flex justify-between text-gray-500">
                                                            <span>Subtotal</span>
                                                            <span className="font-semibold text-gray-800">${totalPrice.toFixed(2)}</span>
                                                      </div>
                                                      <div className="flex justify-between text-gray-500">
                                                            <span>Delivery</span>
                                                            <span className="font-semibold text-gray-800">${0}</span>
                                                      </div>
                                                      <div className="flex justify-between text-gray-400">
                                                            <span>Discount</span>
                                                            <span className="font-semibold text-red-500">-${0}</span>
                                                      </div>
                                                </div>

                                                <div className="flex justify-between items-center pt-1">
                                                      <span className="text-sm font-bold text-gray-700">Total</span>
                                                      <span className="text-xl font-black text-[#1C2E24]">${totalPrice.toFixed(2)}</span>
                                                </div>

                                                {/* ប៊ូតុង Checkout */}
                                                <Link href={'/checkout'}>
                                                      <button className="w-full mt-2 bg-[#0F291B] text-white py-4 px-6 rounded-2xl font-semibold flex items-center justify-center space-x-2 shadow-lg hover:bg-[#173d28] transition active:scale-[0.99]">
                                                            <span>Go to Checkout</span>
                                                            <ChevronRight className="w-4 h-4" />
                                                      </button>
                                                </Link>
                                          </div>
                                    </div>

                              </div>
                              
                        )}
                  </div>
            </div>
      );
}