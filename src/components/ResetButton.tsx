"use client";

import { useState } from "react";
import { useListing } from "@/context/ListingContext";

export default function ResetButton() {
  const { resetAll } = useListing();
  const [confirming, setConfirming] = useState(false);

  const handleClick = () => {
    if (confirming) {
      resetAll();
      setConfirming(false);
    } else {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        px-4 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer border-2
        ${
          confirming
            ? "border-red-300 bg-red-50 text-red-600 hover:bg-red-100"
            : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-700"
        }
      `}
    >
      {confirming ? "Confirm?" : "Reset"}
    </button>
  );
}
