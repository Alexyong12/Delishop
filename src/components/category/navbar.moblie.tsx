"use client";
import "@/app/globals.css";
import Image from "next/image";
import { IoCloseSharp } from "react-icons/io5";
import { GoChevronRight } from "react-icons/go";
import { IoChevronBackOutline } from "react-icons/io5";
import NavbarIcons from "@/lib/link.navbar";
import Link from "next/link";
import { useState } from "react";

import { IoIosMenu } from "react-icons/io";
import { Icon } from "next/dist/lib/metadata/types/metadata-types";

type MobilePageNavbarProps = {
      title?: string;
      backHref: string;
      icon?: Icon;
};

export default function MobilePageNavbar({title,backHref,}: MobilePageNavbarProps) {
      const [menu, setMenu] = useState(false);
      return (
            <header className="flex items-center justify-between px-5 py-4">
                  {/* Back */}
                  <Link href={backHref} className={"flex justify-center items-center w-8 h-8 rounded-lg shadow bg-white"}>
                        <IoChevronBackOutline size={24} />
                  </Link>

                  {/* Title */}
                  <div className="flex flex-row items-center justify-center">
                        <Image src={"/assets/profile/delishop.png"} alt="error" width={25} height={25} className={"rounded-lg"} />
                        <h1 className={"text-black font-medium ms-2"}>
                              {title}
                        </h1>
                  </div>

                  {/* Menu */}
                  <button
                        onClick={() => setMenu(!menu)}
                        className="w-8 h-8 rounded-lg bg-white shadow flex items-center justify-center"
                  >
                        <IoIosMenu size={20} />
                  </button>

                  {/* MOBILE SIDEBAR MENU */}
                  {menu && (
                        <div className="fixed inset-0 bg-black/40 z-50">

                              {/* SIDEBAR */}
                              <div className="w-72 h-full bg-white shadow-xl flex flex-col">

                                    {/* HEADER */}
                                    <div className="flex items-center justify-between p-4">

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
            </header>
      );
}