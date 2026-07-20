export type Product = {
      id: number;
      refId?: string;
      name: string;
      nameLocal?: string;
      image: string;
      price:number;
      onClick?: ()=> void;
      title?:string;
};