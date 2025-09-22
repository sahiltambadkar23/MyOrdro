import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="p-4 bg-white flex justify-between items-center shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <img
          src="/images/video.gif"
          alt="Logo"
          className="w-10 h-10 rounded-full"
        />
        <Link to="/" className="font-bold text-xl tracking-wide text-gray-800 hover:text-blue-600 transition">
          MyOrdro
        </Link>
      </div>

      <Link to="/cart" className="relative hover:scale-110 transition">
        <img
          src="/images/shopping-cart.gif"
          alt="Cart"
          className="w-9 h-9"
        />
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
            {cart.length}
          </span>
        )}
      </Link>
    </nav>
  );
}
