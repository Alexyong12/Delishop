"use client";
import { useRouter } from "next/navigation";
import { IoChevronBackOutline, IoCloseSharp, IoHeartOutline } from "react-icons/io5";
import { IoIosMenu } from "react-icons/io";
import { useState } from "react";
import { GoChevronRight } from "react-icons/go";
import Link from "next/link";
import Image from "next/image";
import NavbarIcons from "@/lib/link.navbar";
export default function NavbarProduct() {
      const router = useRouter();
      const [menu, setMenu] = useState(false);

      return (
            <>
                  {/* NAVBAR */}
                  <div className="flex items-center justify-between px-4 py-3 lg:px-16">

                        {/* BACK BUTTON (always visible) */}
                        <button
                              onClick={()=> router.back()}
                              className="flex items-center gap-1 text-black bg-white w-8 h-8 rounded-lg shadow justify-center"
                        >
                              <IoChevronBackOutline size={20} className={"text-center"} />
                        </button>
                        {/* DESKTOP MENU */}
                        <nav className="hidden lg:flex gap-6 text-[15px] font-medium">
                              <Link href="/shop">Shop</Link>
                              <Link href="/cart">My Cart</Link>
                              <Link href="/checkout">Checkout</Link>
                              <Link href="/profile">Profile</Link>
                        </nav>
                        <div className={"lg:hidden flex flex-row"}> 
                              <button className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg mr-5">
                                    <IoHeartOutline size={20} />
                              </button>
                              {/* MOBILE MENU BUTTON */}
                              <button
                                    onClick={() => setMenu(true)}
                                    className="lg:hidden w-9 h-9 flex items-center justify-center bg-gray-100 rounded-lg"
                              >
                                    <IoIosMenu size={20} />
                              </button>
                        </div>

                  </div>

                  {/* MOBILE SIDEBAR */}
                  {menu && (
                        <div
                              className="fixed inset-0 bg-black/40 z-50"
                              onClick={() => setMenu(false)}
                        >
                              <div
                                    className="w-72 h-full bg-white shadow-xl flex flex-col"
                                    onClick={(e) => e.stopPropagation()}
                              >
                                    {/* HEADER */}
                                    <div className="flex items-center justify-between p-4 border-b">
                                          <Link href="/" className="flex items-center gap-2">
                                                <Image
                                                      src="/assets/profile/delishop.png"
                                                      width={35}
                                                      height={35}
                                                      alt="logo"
                                                      className="rounded-lg"
                                                />

                                                <div className="flex flex-col">
                                                      <h1 className="text-[13px] font-semibold">
                                                            Delishop
                                                      </h1>
                                                      <p className="text-[10px] text-black/50">
                                                            Mini app
                                                      </p>
                                                </div>
                                          </Link>

                                          <button
                                                onClick={() => setMenu(false)}
                                                className="w-8 h-8 flex items-center justify-center bg-black/10 rounded-lg"
                                          >
                                                <IoCloseSharp />
                                          </button>
                                    </div>

                                    {/* MENU ITEMS */}
                                    <div className="flex flex-col p-4 gap-2">
                                          {NavbarIcons.map((item) => {
                                                const Icon = item.icons;

                                                return (
                                                      <Link
                                                            key={item.id}
                                                            href={item.herf}
                                                            onClick={() => setMenu(false)}
                                                            className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100"
                                                      >
                                                            <div className="flex items-center gap-3">
                                                                  <div className="w-8 h-8 flex items-center justify-center bg-black/10 rounded-lg">
                                                                        <Icon size={16} />
                                                                  </div>

                                                                  <span className="text-[13px] font-medium">
                                                                        {item.name}
                                                                  </span>
                                                            </div>

                                                            <GoChevronRight size={16} color="gray" />
                                                      </Link>
                                                );
                                          })}
                                    </div>
                              </div>
                        </div>
                  )}
            </>
      );
}