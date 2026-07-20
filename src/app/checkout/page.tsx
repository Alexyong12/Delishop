"use client";
import "@/app/globals.css";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineHome } from "react-icons/ai";
import { useCart } from "@/context/cart.context";

export default function Checkout(){
      const {counterCart, totalPrice} =useCart(); //call count and price of product for display
      return(
            <main className={"w-11/12 mx-auto lg:mt-10"}>
                  <div className={"w-full grid grid-cols-1 lg:grid-cols-2"}>
                        <div className={"flex flex-col h-auto"}>
                              {/*  */}
                              <div className={"w-full flex flex-col py-2"}>
                                    <h1 className={"text-[12px] font-medium text-black/50"}>
                                          DELIVER ADDRESS
                                    </h1>
                                    <div className={"w-full flex flex-row py-3 px-2 rounded-2xl bg-white shadow"}>
                                          <div className={"w-full flex flex-row justify-between items-center"}>
                                                <div className={"flex flex-row"}>
                                                      <div className={"h-10 w-10 bg-green-200 rounded-2xl flex justify-center items-center"}>
                                                            <AiOutlineHome size={20} className={"text-green-500"} />
                                                      </div>
                                                      <div className={"flex flex-col ms-5 justify-center p-0 m-0"}>
                                                            <h1 className={"text-[15px] text-black font-medium p-0 m-0"}>
                                                                  Home 
                                                            </h1>
                                                            <span className={"text-[12px] text-black/50 font-medium py-0"}>
                                                                  24 Le LoiSt, District 1,HCMC
                                                            </span>
                                                      </div>
                                                </div>
                                                <Link href={'/'}
                                                      className={"text-[15px] font-medium text-green-500"}
                                                >
                                                      Changes
                                                </Link>
                                          </div>
                                    </div>
                              </div>
                              {/*  */}
                              <div className={"w-full py-2 flex flex-col"}>
                                    <h1 className={"text-[12px] font-medium text-black/50"}>
                                          DELIVER TIME
                                    </h1>
                                    <div className={"w-full flex flex-row justify-between gap-2"}>
                                          <div className={"w-40 lg:w-50 py-3 flex flex-col justify-center items-center bg-green-400 rounded-2xl shadow"}>
                                                <h1 className={"text-[15px] text-black font-medium"}>
                                                      Today
                                                </h1>
                                                <p className={"text-[12px] text-black font-medium"}>
                                                      2-4 PM
                                                </p>
                                          </div>
                                          <div className={"w-40 lg:w-50  py-3 flex flex-col justify-center items-center bg-white shadow rounded-2xl"}>
                                                <h1 className={"text-[15px] text-black font-medium"}>
                                                      Today
                                                </h1>
                                                <p className={"text-[12px] text-black font-medium"}>
                                                      5-8 PM
                                                </p>
                                          </div>
                                          <div className={"w-40 lg:w-50  py-3 flex flex-col justify-center items-center bg-white shadow rounded-2xl"}>
                                                <h1 className={"text-[15px] text-black font-medium"}>
                                                      Tomorrow
                                                </h1>
                                                <p className={"text-[12px] text-black font-medium"}>
                                                      2-4 PM
                                                </p>
                                          </div>
                                    </div>
                              </div>
                              {/*  */}
                              <div className={"w-full flex flex-col py-2"}>
                                    <h1 className={"text-[12px] font-medium text-black/50"}>
                                          PAYMENT METHODS
                                    </h1>
                                    <div className={"w-full flex flex-row py-3 px-2 rounded-2xl bg-white shadow"}>
                                          <div className={"w-full flex flex-row justify-between items-center"}>
                                                <div className={"flex flex-row"}>
                                                      <div className={"h-12 w-15 border border-green-500 rounded-2xl flex justify-center items-center"}>
                                                            <Image src={"/assets/images/wingbank.png"} width={25} height={25} alt="Error" />
                                                      </div>
                                                      <div className={"flex flex-col ms-5 justify-center p-0 m-0"}>
                                                            <h1 className={"text-[15px] text-black font-medium p-0 m-0"}>
                                                                  Wing Bank
                                                            </h1>
                                                            <span className={"text-[12px] text-black/50 font-medium py-0"}>
                                                                  Secure in-app pay
                                                            </span>
                                                      </div>
                                                </div>
                                                <input
                                                      type="radio"
                                                      name="payment"
                                                      id="cod"
                                                      className="w-5 h-5 accent-[#609942] cursor-pointer"
                                                />
                                          </div>
                                    </div>
                                    <h1 className="text-[10px] font-medium text-black/50">
                                          Payment handled securely inside to wing bank app
                                    </h1>
                              </div>
                        
                        </div>
                        <div className={"flex flex-col h-auto justify-end items-end"}>
                              <div className={"w-full lg:w-9/12 h-full"}>
                                    <div className={"flex flex-col h-auto w-full py-4"}>
                                          <h1 className={"text-[12px] font-medium text-black/50"}>
                                                ORDERS SUMMARY
                                          </h1>
                                          <div className={"w-full bg-white shadow rounded-2xl h-auto flex flex-col"}>
                                                <div className={"flex flex-row w-full py-4 px-5 justify-between"}>
                                                      <p className={"text-[15px] text-black/50 font-medium"}>
                                                            Items:{counterCart}
                                                      </p>
                                                      <p className={"text-[15px] text-black font-medium"}>
                                                            ${totalPrice.toFixed(2)}
                                                      </p>
                                                </div>
                                                <div className={"flex flex-row w-full py-4 px-5 justify-between"}>
                                                      <p className={"text-[15px] text-black/50 font-medium"}>
                                                            Dilivery fee
                                                      </p>
                                                      <p className={"text-[15px] text-black font-medium"}>
                                                            $12.00
                                                      </p>
                                                </div>
                                                <div className={"flex flex-row w-full py-4 px-5 justify-between"}>
                                                      <p className={"text-[15px] text-black/50 font-medium"}>
                                                            Promo
                                                      </p>
                                                      <p className={"text-[15px] text-black font-medium"}>
                                                            $12.00
                                                      </p>
                                                </div>
                                                <div className={"flex flex-row w-full py-4 px-5 justify-between border-t border-black/50"}>
                                                      <p className={"text-[15px] text-black/50 font-medium"}>
                                                            Total:
                                                      </p>
                                                      <p className={"text-[15px] text-black font-medium"}>
                                                            ${totalPrice.toFixed(2)}
                                                      </p>
                                                </div>
                                          </div>
                                          <button type="button"
                                                className={"w-full py-3 text-center bg-black text-white font-medium mt-8 rounded-2xl"}
                                          >
                                                Pay ${totalPrice.toFixed(2)}
                                          </button>
                                    </div>
                              </div>
                        </div>
                  </div>
            </main>
      );
};