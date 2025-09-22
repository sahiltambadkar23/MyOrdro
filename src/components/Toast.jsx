import React, { useEffect } from "react";

export default function Toast({ message, show, setShow }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => setShow(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [show, setShow]);

  if (!show) return null;

  return (
    <div className="fixed top-6 right-4 bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg animate-bounce">
      {message}
    </div>
  );
}
