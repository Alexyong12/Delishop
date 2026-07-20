import "@/app/globals.css";
import { IoLocationOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";
import Link from "next/link";

export default function SlidePage() {
      return (
            <div className="lg:h-100 w-12/12 flex justify-center">
                  <main className="relative w-11/12 h-50 lg:h-100 rounded-2xl overflow-hidden bg-green-900 z-[-1]">
                        <div className="absolute inset-0 bg-black/30">
                              <div className="absolute top-0 right-0 h-25 w-25 lg:h-60 lg:w-60 rounded-ee-4xl rounded-b-full bg-white/20"></div>
                              <div className="flex h-full flex-col lg:ps-20 lg:py-6">
                                    <div className={"flex flex-row px-3 pt-5 lg:pt-20"}>
                                          <IoLocationOutline className={"text-[20px]"} color="white" />
                                          <span className={"text-[12px] lg:text-[18px] font-medium text-green-400 lg:text-white"}>
                                                Deliver to -Destrict 1
                                          </span>
                                          <RiArrowDropDownLine className={"text-[20px]"} color="white" />
                                    </div>
                                    <div className={"flex w-60 py-5 px-5 lg:w-auto"}>
                                          <h1 className={"text-[18px] lg:text-5xl font-medium text-white"}>
                                                Fresh groceries right to your door
                                          </h1>
                                    </div>
                                    <Link href="/category" className="w-70 lg:w-100 mx-5 lg:mx-3">
                                          <div className="h-10 bg-white rounded-2xl flex items-center px-3 cursor-pointer">
                                                <IoSearch className="text-gray-400 text-xl" />
                                                <span className="ml-2 text-gray-400">
                                                      Search fresh products
                                                </span>
                                          </div>
                                    </Link>
                              </div>
                        </div>
                  </main>
            </div>
      );
} 

//slider for call to use in page home page in src folder