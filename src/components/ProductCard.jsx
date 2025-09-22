import React, { useState } from "react";
import { useCart } from "../hooks/useCart";
import Toast from "./Toast";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowToast(true);
  };

  return (
    <div className="border rounded-2xl shadow-md p-4 flex flex-col items-center text-center transition-transform duration-200 hover:scale-105 hover:shadow-xl bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="w-32 h-32 object-cover rounded-lg mb-3"
      />
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-gray-600 text-sm mt-1">{product.description}</p>
      <p className="mt-2 font-bold text-blue-600 text-lg">₹{product.price}</p>
      <button
        onClick={handleAddToCart}
        className="mt-3 bg-blue-500 text-white px-5 py-2 rounded-full shadow-md hover:bg-blue-600 transition"
      >
        Add to Cart
      </button>

      <Toast
        message={`${product.name} added to cart`}
        show={showToast}
        setShow={setShowToast}
      />
    </div>
  );
}
