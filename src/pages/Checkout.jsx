import React from "react";
import { Link } from "react-router-dom";

export default function Checkout() {
  return (
    <div className="p-4 flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
      <h1 className="text-3xl font-extrabold mb-3 text-green-600 animate-bounce">
        ✅ Order Confirmed!
      </h1>
      <p className="mb-4 text-gray-700">Thank you for your purchase </p>
      <Link
        to="/"
        className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 shadow-md transition"
      >
        Back to Products
      </Link>
    </div>
  );
}
