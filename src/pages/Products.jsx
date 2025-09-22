import React from "react";
import ProductCard from "../components/ProductCard";
import PRODUCTS from "../data/products";

export default function Products() {
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-50 min-h-screen">
      {PRODUCTS.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
