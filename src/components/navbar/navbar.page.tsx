//Nav bar for root of pages
"use client";
import "@/app/globals.css";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { GoChevronRight } from "react-icons/go";
import NavbarIcons from "@/lib/link.navbar"; //Call data form folder lib
import Navbar from "@/lib/link";
import { usePathname } from "next/navigation";
export default function NavbarPage() {
      const [menu, setMenu] = useState<boolean>(false);
      //for dropdown menu of pages
     const pathname = usePathname();
     
      return (
            <main className={"min-w-full z-100"}>
                  <div className={"w-full duration-300 flex flex-row justify-between py-4 lg:py-3"}>
                               <Link href={'/'} className={"flex flex-row justify-center items-center w-auto ps-5 lg:ps-16"}>
                                    <Image
                                          className={"rounded-lg w-8 lg:w-8 h-8 lg:h-8"}
                                          src={"/assets/profile/delishop.png"} width={25} height={25} alt="Error Image"
                                    />

                                    <span className={"ps-1 lg:ps-3 flex flex-col m-0"}>
                                          <h1 className={"text-[13px] lg:text-[15px] font-medium"}>Delishop</h1>
                                          <p className={"text-[9px] lg:text-[11px] font-medium text-black/50 p-0 py-0"}>Wring Bank mini app</p>
                                    </span>

                              </Link>
                        

                        <div className={"hidden lg:flex flex-row pr-16"}>
                              {
                                    Navbar.map((item)=>{
                                          const isActive= pathname === item.herf;
                                          return(
                                          <Link key={item.id} href={`${item.herf}`}
                                                className={`
                                                      p-2 text-[15px] text-black font-medium
                                                      ${isActive ? 'underline text-green-500' : 'text-black'}
                                                `}
                                          >
                                                {item.name}
                                          </Link>
                                    )})
                              }
                        </div>
                        <div className={"flex lg:hidden border-black/20 justify-center items-center mr-5"}>
                              <div className={"shadow w-8 h-8 rounded-lg bg-white cursor-pointer mr-3 flex justify-center items-center"}>
                                    <IoMdNotificationsOutline size={18} />
                              </div>
                              <div className={"w-8 h-8 rounded-lg bg-white shadow cursor-pointer flex justify-center items-center"}>
                                    <IoIosMenu size={18} onClick={() => setMenu(!menu)} />
                              </div>
                        </div>
                  </div>
                  {/* popup Menu */}
                  {
                        menu && (
                              <div className={"fixed inset-0 bg-black/30 z-100"}>
                                    <div className={"min-h-screen w-75 flex flex-col bg-white shadow-2xl duration-100"}>
                                          <div className={" bg-white w-full py-4 flex flex-row justify-between"}>
                                                <Link href={'/'} className={"flex flex-row justify-center items-center w-auto ps-5 lg:ps-13"}>
                                                      <Image
                                                            className={"rounded-lg w-8 lg:w-10 h-8 lg:h-10"}
                                                            src={"/assets/profile/delishop.png"} width={25} height={25} alt="Error Image"
                                                      />

                                                      <span className={"ps-1 flex flex-col m-0"}>
                                                            <h1 className={"text-[13px] font-medium"}>Delishop</h1>
                                                            <p className={"text-[9px] font-medium text-black/50 p-0 py-0"}>Wring Bank mini app</p>
                                                      </span>
                                                </Link>
                                                <div className={"w-8 h-8 bg-black/20 rounded-lg mr-5 flex justify-center items-center cursor-pointer"}>
                                                      <IoCloseSharp onClick={() => setMenu(!menu)} />
                                                </div>
                                          </div>
                                          <div className={"w-full"}>
                                                <div className={"flex flex-col py-4 ps-4"}>
                                                      {
                                                            NavbarIcons.map((item)=>{
                                                                 // const icon = item.icons;
                                                                  return(
                                                                        <Link key={item.id} href={`${item.herf}`}
                                                                              onClick={() => setMenu(false)}
                                                                              className={"flex justify-between items-center p-2 mt-2"}
                                                                        >
                                                                              <span className={"flex flex-row justify-center items-center"}>
                                                                                    <span className={"w-8 h-8 rounded-lg bg-black/20 flex justify-center items-center"}>
                                                                                          <item.icons size={15} />
                                                                                    </span>
                                                                                    <p className={"ps-2 font-medium text-[13px]"}>{item.name}</p>
                                                                              </span>
                                                                              <GoChevronRight size={15} color="gray" />
                                                                        </Link>
                                                                  )
                                                            })
                                                      }
                                                </div>
                                          </div>

                                    </div>
                              </div>
                        )
                  }
            </main>
      );
}