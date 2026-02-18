"use client";

import { useState } from "react";
import { DollarSign, Bitcoin } from "lucide-react";
import CurrencyConverter from "./components/CurrencyConverter";
import CryptoConverter from "./components/CryptoConverter";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"currency" | "crypto">("currency");

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
      {/* Tab Switcher */}
      <div className="w-full max-w-lg mb-6 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-2 flex gap-2">
          <button
            onClick={() => setActiveTab("currency")}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm sm:text-base transition-all flex items-center justify-center gap-2 ${
              activeTab === "currency"
                ? "bg-linear-to-r from-indigo-500 to-purple-500 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <DollarSign className="w-5 h-5" />
            Currencies
          </button>
          <button
            onClick={() => setActiveTab("crypto")}
            className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm sm:text-base transition-all flex items-center justify-center gap-2 ${
              activeTab === "crypto"
                ? "bg-linear-to-r from-orange-500 to-pink-500 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Bitcoin className="w-5 h-5" />
            Crypto
          </button>
        </div>
      </div>

      {/* Active Converter */}
      {activeTab === "currency" ? <CurrencyConverter /> : <CryptoConverter />}
    </main>
  );
}
