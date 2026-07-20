import Link from "next/link";
import dataService from "@/services/data.service";
export default function CategoryPage() {
      const categories = dataService.getCategories();
      return (
            <main className="w-11/12 mx-auto mt-6">
                  {/* TITLE */}
                  <h1 className="text-2xl font-bold text-green-900">
                        All Categories
                  </h1>
                  {/* GRID FOR DESKTOP + SCROLL FOR MOBILE */}
                  <div className="mt-6 gap-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {categories.map((cat) => {

                              return (
                                    <Link
                                          key={cat.id}
                                          href={`/category/${cat.id}`}
                                          className="flex flex-col items-center justify-center p-4 bg-white shadow rounded-xl hover:scale-100 transition"
                                    >
                                          {/* ICON BOX */}
                                          <div
                                                className={`w-16 h-16 flex items-center justify-center rounded-2xl`}
                                          >
                                                <img src={cat.image} width={20} height={20} alt={cat.name} />
                                          </div>

                                          {/* NAME */}
                                          <p className="mt-2 text-sm font-medium text-gray-700">
                                                {cat.name}
                                          </p>
                                    </Link>
                              );
                        })}

                  </div>
            </main>
      );
}