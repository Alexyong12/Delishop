import "@/app/globals.css";
import { BrandServices } from "@/services/brands.service";
import Link from "next/link";

export default function PagePatner(){
      const brands = BrandServices.getAll();
      console.log(brands);
      return(
            <main className={"w-12/12 mx-auto"}>
                  <div className={"mt-6 flex gap-4 overflow-x-auto pb-2 no-scrollbar"}>
                        {
                              brands.map((items)=>(
                                    <Link
                                          key={items.brand_id}
                                          href={`/category/${items.brand_id}`}
                                          className="shrink-0 flex flex-col items-center"
                                    >
                                          <div
                                                className={`shadow flex h-16 w-16 items-center justify-center rounded-2xl transition duration-300 hover:scale-105 lg:h-20 lg:w-20`}
                                          >
                                                <img src={items.image} width={20} height={20} alt={items.name} className={"object-cover w-10 h-10 rounded-2xl"}/>
                                          </div>

                                          <p className="mt-2 text-center text-xs font-medium text-gray-600 lg:text-sm">
                                                {items.name}
                                          </p>
                                    </Link>
                              ))
                        }
                  </div>
            </main>
      );
}