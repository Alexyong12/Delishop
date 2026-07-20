"use client";
import { useMemo, useState } from "react";
import { CiSearch } from "react-icons/ci";
import AddToCartButton from "@/ui/addToCart.button";
import BoxComponents from "@/ui/components/page/box.comopnents";
import { DataType, CategoryType } from "@/types/data/data";
export default function CategoryClient({products,}: {products: DataType[];}) {

      const [search, setSearch] = useState("");
      const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
      // Get categories safely
      const categories = useMemo(() => {
            const map = new Map<number, CategoryType>();
            products.forEach((product) => {
                  if (product.category) {
                        map.set(product.category.id,product.category);
                  }
            });
            return [...map.values()];
      }, [products]);
      console.log(categories,"12 ============")
      // Filter products
      const filteredProducts = useMemo(() => {
            return products.filter((product) => {
                  const matchCategory = selectedCategory === null || product.category?.id === selectedCategory;
                  const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
                  return matchCategory && matchSearch;
            });
      }, [products,selectedCategory,search]);
      return (
            <>
                  {/* Search */}
                  <div className="bg-white w-80 lg:w-100 flex mx-auto mt-2 h-11 rounded-lg border border-green-200">
                        <div className="w-10 flex justify-center items-center">
                              <CiSearch size={18} />
                        </div>
                        <input
                              type="search"
                              placeholder="Search..."
                              className="w-full outline-none"
                              value={search}
                              onChange={(e) => setSearch(e.target.value)}
                        />
                  </div>
                  {/* Category Filter */}
                  {
                        categories.length > 0 && (
                              <div className="w-11/12 mx-auto flex gap-3 mt-5 overflow-x-auto">
                                    <button
                                          onClick={() => setSelectedCategory(null)}
                                          className={`
                                                px-4 py-2 rounded-full whitespace-nowrap ${selectedCategory === null ? "bg-green-600 text-white" : "border"}
                                          `}
                                    >
                                          All
                                    </button>
                                    {
                                          categories.map((category) => (
                                                <button
                                                      key={category.id}
                                                      onClick={() => setSelectedCategory(category.id)}
                                                      className={`
                                                px-4 py-2 rounded-full whitespace-nowrap
                                                ${selectedCategory === category.id
                                                                  ?
                                                                  "bg-green-600 text-white"
                                                                  :
                                                                  "border"
                                                            }
                                                `}
                                                >
                                                      {category.name}
                                                </button>

                                          ))
                                    }
                              </div>

                        )
                  }
                  {/* Products */}
                  <div className="w-11/12 mx-auto mt-6">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                              {
                                    filteredProducts.map((product) => (
                                          <BoxComponents
                                                key={product.id}
                                                {...product}
                                          >
                                                <AddToCartButton
                                                      product={product}
                                                      title="+"
                                                      className="rounded-full bg-green-600 w-10 h-10"
                                                />
                                          </BoxComponents>
                                    ))
                              }
                        </div>
                        {
                              filteredProducts.length === 0 && (
                                    <p className="text-center mt-10 text-gray-500">
                                          No products found.
                                    </p>
                              )
                        }


                  </div>


            </>
      );
}