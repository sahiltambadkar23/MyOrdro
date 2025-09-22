import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0)
    return <p className="p-6 text-center text-gray-500">Your cart is empty 🛒</p>;

  return (
    <div className="p-4 space-y-4 bg-gray-50 min-h-screen">
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border p-3 rounded-xl shadow-sm bg-white"
        >
          <div>
            <h2 className="font-semibold text-lg">{item.name}</h2>
            <p className="text-gray-600">
              ₹{item.price} × {item.quantity}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              className="w-16 border rounded px-2 py-1 focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600 transition"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <h2 className="text-xl font-bold text-right">Total: ₹{totalPrice}</h2>
      <div className="flex justify-end">
        <Link
          to="/checkout"
          className="bg-green-500 text-white px-6 py-2 rounded-full hover:bg-green-600 shadow-md transition"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
