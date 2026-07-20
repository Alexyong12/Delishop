"use client";
import "@/app/globals.css";
import Link from "next/link";
import { ReactNode } from "react";
import { Product } from "@/types/product";

interface BoxProp extends Product 
{ 
      children?: ReactNode;
};

export default function BoxComponents({ id,name,image,price,nameLocal,children,}: BoxProp) {
      return (
            <div className="bg-white rounded-lg shadow p-4">
                  {/* Image */}
                  <Link href={`/shop/${id}`}>
                        <div className="bg-gray-100 rounded-lg h-25 lg:h-40 cursor-pointer hover:opacity-80 transition">
                              <img src={image} alt={name} className={"object-cover h-full w-full"} />
                        </div>
                  </Link>

                  {/* Product Name */}
                  <h2 className="font-semibold mt-3">
                        {name}
                  </h2>

                  {/* Slug */}
                  <p className="text-sm text-gray-500">
                        {nameLocal}
                  </p>

                  {/* Price & Button */}
                  <div className="flex justify-between items-center mt-4">
                        <span className="font-bold">
                              ${price}
                        </span>

                        {children}
                  </div>
            </div>
      );
}