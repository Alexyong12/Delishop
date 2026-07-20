import "@/app/globals.css";
import sellerService from "@/services/seller.service";

import AddToCartButton from "@/ui/addToCart.button";
import BoxComponents from "@/ui/components/page/box.comopnents";
import Link from "next/link";
export default function ChildSeller(){
      const sellers = sellerService.getAll();
      console.log(sellers,"=>Seller")
      return(
            <main className={"w-12/12 mx-auto mt-5"}>
                  <div className={"w-full flex flex-col"}>
                        <div className={"w-ful flex flex-row justify-between"}>
                              <h1 className={"text-xl font-semibold text-green-900 lg:text-3xl"}>
                                    Best Seller
                              </h1>
                              <Link href={`/seller`}
                                    className={"text-[16px] font-medium text-green-500"}
                              >
                                    See all
                              </Link>
                        </div>
                        {/* Display data of seller */}
                        <div className={"grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-5"}>
                              {
                                    sellers.slice(0,4).map((seller)=>(
                                          <div key={seller.id} className="bg-white rounded-lg shadow p-4">
                                                {/* Image */}
                                                <Link href={`/seller/${seller.id}`}>
                                                      <div className="bg-gray-100 rounded-lg h-25 lg:h-40 cursor-pointer hover:opacity-80 transition">
                                                            <img src={seller.image} alt={seller.name} className={"object-cover h-full w-full"} />
                                                      </div>
                                                </Link>

                                                {/* Product Name */}
                                                <h2 className="font-semibold mt-3">
                                                      {seller.name}
                                                </h2>

                                                {/* Slug */}
                                                <p className="text-sm text-gray-500">
                                                      { }
                                                </p>

                                                {/* Price & Button */}
                                                <div className="flex justify-between items-center mt-4">
                                                      <span className="font-bold">
                                                            ${seller.price}
                                                      </span>

                                                      <AddToCartButton 
                                                            product={seller}
                                                            title="+"
                                                            className={"rounded-full bg-green-500"}
                                                      />
                                                </div>
                                          </div>
                                    ))
                              }
                        </div>
                  </div>
            </main>
      );
};