import React from "react";
import { FaPaypal, FaCreditCard } from "react-icons/fa";

function PayPalButton({ onClick }) {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Pay with PayPal Button */}
      <button
        onClick={onClick}
        className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300 w-full"
      >
        <FaPaypal className="text-2xl" />
        <span>Pay with PayPal</span>
      </button>

      {/* OR Separator */}
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <div className="border-t border-gray-300 w-16"></div>
        <span>OR</span>
        <div className="border-t border-gray-300 w-16"></div>
      </div>

      {/* Pay with Card Button */}
      <button
        onClick={onClick}
        className="flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300 w-full"
      >
        <FaCreditCard className="text-2xl" />
        <span>Pay with Card</span>
      </button>
    </div>
  );
}

export default PayPalButton;
