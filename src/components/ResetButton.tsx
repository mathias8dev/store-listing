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
        px-4 py-3 rounded-xl text-[13px] font-semibold transition-all duration-200 cursor-pointer border
        ${
          confirming
            ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]"
            : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:border-[var(--field-border)]"
        }
      `}
    >
      {confirming ? "Confirm?" : "Reset"}
    </button>
  );
}
