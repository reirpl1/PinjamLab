"use client";

import { useFormStatus } from "react-dom";

export default function TombolMasuk() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full p-2 rounded text-white font-medium transition-all duration-200 ${
        pending
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {pending ? "Memproses..." : "Masuk"}
    </button>
  );
}
