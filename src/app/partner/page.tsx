import Link from "next/link";
import { BrandServices } from "@/services/brands.service";
export default function PartnerPage() {
      const brands = BrandServices.getAll();
      console.log(brands)
      return (
            <main className="w-11/12 mx-auto mt-6">
                  {/* TITLE */}
                  <h1 className="text-2xl font-bold text-green-900">
                        All Partner
                  </h1>
                  {/* GRID FOR DESKTOP + SCROLL FOR MOBILE */}
                  <div className="mt-6 gap-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {brands.map((brand) => {

                              return (
                                    <Link
                                          key={brand.brand_id}
                                          href={`/category/${brand.brand_id}`}
                                          className="flex flex-col items-center justify-center p-4 bg-white shadow rounded-xl hover:scale-100 transition"
                                    >
                                          {/* ICON BOX */}
                                          <div
                                                className={`w-16 h-16 flex items-center justify-center rounded-2xl`}
                                          >
                                                <img src={brand.image} width={20} height={20} alt={brand.name} />
                                          </div>

                                          {/* NAME */}
                                          <p className="mt-2 text-sm font-medium text-gray-700">
                                                {brand.name}
                                          </p>
                                    </Link>
                              );
                        })}

                  </div>
            </main>
      );
}