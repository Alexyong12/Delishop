import data from "@/data/data.json";
import { DataType, CategoryType } from "@/types/data/data";
class DataService {
      private products = data.data as any as DataType[];
      getAll(): DataType[] {
            return this.products;
      };
      getDiscount():DataType[]{
            return this.products.filter((item)=> item.discount > 0);
      }
      getCategories(): CategoryType[] {
            const map = new Map<number, CategoryType>();
            this.products.forEach((item) => {
                  if (item.category) {
                        map.set(item.category.id,item.category);
                  }
            });
            return Array.from(map.values());
      }
}
export default new DataService();