import NavbarProduct from "@/components/category/navbar.product";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdNavigateNext } from "react-icons/md";
import CartTotal from "@/ui/cartTotal";
import ProductQuantity from "@/ui/productQuantity";
import Link from "next/link";
import { DataType } from "@/types/data/data";
import sellerService from "@/services/seller.service";
import { SellerType } from "@/types/data/seller";

export default async function SellerPage({params,}: {params: Promise<{ id: SellerType }>;}) {
      const products = sellerService.getAll();
      const { id } = await params; //params for display items only
      const product = products.find((p) => p.id === Number(id)); //check condition, it true display items, type params is string, convert to number
      if (!product) {
            return (
                  <div className="w-full h-screen flex items-center justify-center">
                        <h1 className="text-lg font-medium">
                              Product not found
                        </h1>
                  </div>
            );
      }
      return (
            <>
                  <NavbarProduct />
                  {/* PAGE WRAPPER */}
                  <div className="w-full px-4 sm:px-6 lg:w-11/12 mx-auto py-6">

                        {/* PRODUCT CARD */}
                        <div className="flex flex-col lg:flex-row gap-6">

                              {/* IMAGE */}
                              <div className="p-3 w-full lg:w-1/2 py-5 shadow rounded-lg transform-view duration-300 hover:scrollbar-thumb-cyan-400">
                                    
                                    <img src={product.image} alt={product.name} className={"w-full h-100 object-cover"}/>
                              </div>

                              {/* DETAILS */}
                              <div className="w-full lg:w-1/2 flex flex-col">

                                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                                          {product.name}
                                    </h1>

                                    <p className="text-gray-500 mt-1 text-sm sm:text-base">
                                    
                                    </p>
                                    <div className={"flex flex-row justify-between"}>
                                          <div className={"flex flex-row"}>
                                                <h1 className={"text-green-500 font-medium"}>
                                                      ${product.price} /each
                                                </h1>
                                          </div>
                                          {/* <div className={"flex flex-row w-30 rounded-2xl overflow-auto"}>
  
                                                <AddToCartButton product={product} title="+" />
                                                <p className={"w-10 h-10 bg-white flex justify-center items-center font-medium text-[18px]"}>
                                                      {0}
                                                </p>
                                                <p className={"w-10 h-10 bg-green-600 flex justify-center items-center font-medium text-[18px]"}>
                                                      -
                                                </p>
                                          </div> */}
                                          {/* Page for display void like increment, deincrement, qty -> form ui->productQuantity */}
                                          <ProductQuantity product={product} />
                                    </div>
                                    {/* DESCRIPTION */}
                                    <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                                          {/* {product.description || "No description available"} */}
                                    </p>
                                    <div className={"grid grid-cols-3 gap-5 mt-1"}>
                                          <div className="h-15 rounded-lg bg-white shadow flex flex-col justify-center items-center">
                                                <h1 className={"text-[15px] font-medium"}>
                                                      160
                                                </h1>
                                                <p className={"text-[13px] font-medium text-black/30"}>
                                                      cll
                                                </p>
                                          </div>
                                          <div className="h-15 rounded-lg bg-white shadow flex flex-col justify-center items-center">
                                                <h1 className={"text-[15px] font-medium"}>
                                                      160
                                                </h1>
                                                <p className={"text-[13px] font-medium text-black/30"}>
                                                      cll
                                                </p>
                                          </div>
                                          <div className="h-15 rounded-lg bg-white shadow flex flex-col justify-center items-center">
                                                <h1 className={"text-[15px] font-medium"}>
                                                      160
                                                </h1>
                                                <p className={"text-[13px] font-medium text-black/30"}>
                                                      cll
                                                </p>
                                          </div>
                                    </div>
                                    <div className={"w-full mt-3 h-15 rounded-lg bg-white shadow flex flex-row justify-between items-center px-5"}>
                                          <div className={"flex flex-row justify-center items-center"}>
                                                <CiDeliveryTruck size={25} />
                                                <span className={"flex flex-col justify-center items-start ms-5"}>
                                                      <h1 className={"text-[15px] text-black font-medium"}>Free delivery over $25</h1>
                                                      <p className={"text-[10px] text-black/50 font-medium"}>Delivered to district</p>
                                                </span>
                                          </div>
                                          <div>
                                                <MdNavigateNext size={25} />
                                          </div>
                                    </div>

                                    <div className={"border border-t-green-600 mt-5"}></div>
                                    {/* BUTTON */}
                                    <div className={"w-full flex flex-row justify-between mt-5 items-center"}>
                                          {/* <div className={"w-30 flex justify-center items-center flex-col"}>
                                                <h1 className={"text-[18px] font-medium text-black"}>Total:</h1>
                                                <h1 className={"text-[15px] text-green-500 font-medium"}>$0.00</h1>
                                          </div> */}
                                          <CartTotal />
                        
                                          <Link href="/cart" className="w-60 lg:w-100 bg-green-500 text-white px-6 py-3 rounded-lg text-sm sm:text-base font-medium active:scale-95 transition text-center">
                                                Add to Cart
                                          </Link>
                                    </div>

                              </div>
                        </div>
                  </div>
            </>
      );
}