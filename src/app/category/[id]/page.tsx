import NavbarCategory from "@/components/category/navbar";
import CategoryClient from "./CategoryClient";
import dataService from "@/services/data.service";
import { notFound } from "next/navigation";
export default async function CategoryPage({params,}: {params: Promise<{ id: string }>}) {
      const { id } = await params;
      const products = dataService.getAll();
      const categories = dataService.getCategories();
      console.log(categories,"=============")
      let displayProducts:any = [];
      let title = "";
      // 1. Check Category
      const category = categories.find((item) => item.id === Number(id));
      if (category) {
            displayProducts = products.filter((product) =>product.category?.id === category.id);
            title = category.name;
      }
      // 2. Check Brand
      // Check Brand
      else {
            const brandProduct = products.find((product) => product.brand?.id === Number(id));
            if (brandProduct) {
                  displayProducts = products.filter((product) =>product.brand?.id === Number(id));
                  title = brandProduct.brand?.name ?? "Brand";
            }
      }
      if (displayProducts.length === 0) {
            notFound();
      }
      return (
            <>
                  <NavbarCategory name={title} />
                  <CategoryClient
                        products={displayProducts}
                  />
            </>
      );
}