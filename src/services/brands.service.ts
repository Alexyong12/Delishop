import { BrandType, DataType } from "@/types/data/data";
import brands from "../data/data.json";

export class BrandServices{
      static getAll(): BrandType[] {
            return brands.brands as BrandType[];
      }
}