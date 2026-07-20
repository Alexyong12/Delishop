import "@/app/globals.css";
//import products from "@/lib/data/product"; 
import dataService from "@/services/data.service";
//call data from lib->product type json
import AddToCartButton from "@/ui/addToCart.button";
import BoxComponents from "@/ui/components/page/box.comopnents";
//components addtoCartButton for user add to cart
export default function Shopping() {
      const products= dataService.getAll();
      console.log(products)
      return (
            <main className={"w-11/12 lg:mt-8 h-100 mx-auto flex flex-col"}>
                  <div className={"flex flex-col"}>
                        <h1 className={"w-full py-5 text-[15px] lg:text-[18px] text-black font-medium"}>
                              List of Products
                        </h1>
                  </div>
                  {/* display items , check condition if product <= 0 , it is display (Not found) and product > 0 display items*/}
                  {
                        products.length <= 0 ? (
                              <div className={"w-full h-screen flex justify-center items-center"}>
                                    <h1 className={"text-[18px] font-medium"}>
                                          Product not found
                                    </h1>
                              </div>
                        ) : (
                              <div className={"w-full mt-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5"}>
                              {
                                    products.map((item)=>(
                                          <BoxComponents
                                                key={item.id}
                                                {...item}
                                          >
                                                <AddToCartButton
                                                      product={item}
                                                      title="+"
                                                      className="rounded-full bg-green-600 w-10 h-10"
                                                />
                                          </BoxComponents>
                                    ))
                              }  
                              </div>
                        )
                  }
            </main>
      );
};