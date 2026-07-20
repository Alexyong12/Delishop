
export type DataType = {
      id: number;
      refId: string;
      name: string;
      nameLocal: string;
      image: string;
      price:number;
      category: CategoryType;
      brand:BrandType,
      discount:number;
      
      categoryId: number;
      isSale: boolean;
      isOrganic: boolean;
      stock: number;

      //add new but not use it
      isFavorite:number;
      weight:number;


};
export type CategoryType = {
      id: number;
      refId: string;
      name: string;
      image: string;
      description: string;
};
export type BrandType ={
      id:number;
      brand_id: number;
      brand_ref_id: string;
      name: string;
      image: string;
};