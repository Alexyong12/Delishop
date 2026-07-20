import "@/app/globals.css";
import sellerService from "@/services/seller.service";
import AddToCartButton from "@/ui/addToCart.button";
import Link from "next/link";
export default function PageSeller(){
      const sellers = sellerService.getAll();
      return(
            <main className={"w-11/12 mx-auto px-1"}>
                  <div className={"w-full flex flex-col"}>
                        <h1 className={"text-2xl font-medium text-green-900"}>All Seller</h1>
                        {/* Display data of seller */}
                        <div className={"w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-3"}>
                              {
                                    sellers.map((seller)=>(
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
                                                            product={seller} title="+"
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