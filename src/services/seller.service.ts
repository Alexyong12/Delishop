import { SellerType } from "@/types/data/seller";
import seller from "../data/25.json";
class Seller{
      public products = seller.data as any;
      getAll(): SellerType[]{
            return this.products;
      };
};
export default new Seller;
