import "@/app/globals.css";
import PagePatner from "@/components/page/patner/page";
import ChildSeller from "@/components/page/seller/page";
import dataService from "@/services/data.service";
import AddToCartButton from "@/ui/addToCart.button";
import Link from "next/link";

export default function HomePageCustomer(){
      const categories = dataService.getCategories();
      const discount = dataService.getDiscount();
      return(
            <>
                  <main className="w-11/12 mx-auto mt-8">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                              <h1 className="text-xl font-semibold text-green-900 lg:text-3xl">
                                    Categories
                              </h1>
                              <Link
                                    href="/category"
                                    className="text-sm text-green-600 font-medium hover:text-green-700"
                              >
                                    See All
                              </Link>
                        </div>
                        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                              {
                                    categories.map((item) => (
                                                <Link
                                                      key={item.id}
                                                      href={`/category/${item.id}`}
                                                      className="shrink-0 flex flex-col items-center"
                                                >
                                                      <div
                                                            className={`shadow flex h-16 w-16 items-center justify-center rounded-2xl transition duration-300 hover:scale-105 lg:h-20 lg:w-20`}
                                                      >
                                                            <img src={item.image} width={20} height={20} alt={item.name} className={"w-10 h-10"}/>
                                                      </div>

                                                      <p className="mt-2 text-center text-xs font-medium text-gray-600 lg:text-sm">
                                                            {item.name}
                                                      </p>
                                                </Link>
                                    ))
                              }
                        </div>
            </main>
            {/* products */}
            <main className={"w-11/12 mx-auto mt-5"}>
                  <div className={"w-full h-auto flex flex-col"}>
                        <div className={"w-full flex flex-col"}>
                              <div className={"flex flex-row justify-between"}>
                                    <div className={"flex flex-row items-center"}>
                                          <h1 className={"sm:text-[15px] lg:text-[20px] font-medium"}>
                                                Deals for you
                                          </h1>
                                          <span className={"ms-2 lg:ms-10 bg-green-100 w-22 lg:h-6 lg:w-30 rounded-lg"}>
                                                <h1 className={"text-[10px] lg:text-[15px] font-medium text-green-400 text-center"}>
                                                      UP TO 30% OFF
                                                </h1>
                                          </span>
                                    </div>
                                    <Link href={'/shop'} className={"text-[15px] text-green-600 font-medium"}>
                                          See All
                                    </Link>
                              </div>
                              {/* products */}
                              <div className={"w-full z-[9999px] mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5"}>
                                    {
                                          discount.splice(0,4).map((item)=>(
                                                <div key={item.id} className="bg-white rounded-lg shadow p-4">

                                                      {/* Image */}
                                                      <Link href={`/shop/${item.id}`}>
                                                            <p className={"absolute px-2 text-[13px] bg-green-400 rounded-lg"}>
                                                                  30%
                                                            </p>
                                                            <div className="bg-gray-100 rounded-lg h-25 lg:h-40 cursor-pointer hover:opacity-80 transition">
                                                                  <img src={item.image} alt={item.name} className={"object-cover h-full w-full"} />
                                                            </div>
                                                      </Link>

                                                      {/* Product Name */}
                                                      <h2 className="font-semibold mt-3 text-[12px] lg:text-[16px]">
                                                            {item.name.slice(0,90)}...
                                                      </h2>

                                                      {/* Slug */}
                                                      <p className="text-sm text-gray-500">
                                                            {item.nameLocal}
                                                      </p>
                                                      {/* Price & Button */}
                                                      <div className="flex justify-between items-center mt-4">
                                                            <span className="font-bold flex flex-row justify-center items-center">
                                                                  ${item.price} 
                                                                  <p className={"text-[10px] bg-gray-300 ms-1 lg:ms-4 rounded-lg text-center w-10 line-through"}>
                                                                        ${item.discount}
                                                                  </p>
                                                            </span>
                                                            <AddToCartButton 
                                                                  product={item} title="+"
                                                                  className={"rounded-full bg-green-500"}
                                                            />
                                                      </div>
                                                </div>
                                          ))
                                    }
                              </div>


                        </div>


                  </div>
                  {/* seller */}
                  <ChildSeller />
                  <div className={"w-full mt-5"}>
                              <div className="flex items-center justify-between">
                                    <h1 className="text-xl font-semibold text-green-900 lg:text-3xl">
                                          Shop partner
                                    </h1>

                                    <Link
                                          href="/partner"
                                          className="text-sm text-green-600 font-medium hover:text-green-700"
                                    >
                                          See All
                                    </Link>
                              </div>
                  </div>
                  {/* patner */}
                  <PagePatner />
            </main>

            </>
      );
};