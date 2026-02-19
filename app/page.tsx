"use client";

import { useState } from "react";
import { DollarSign, Bitcoin } from "lucide-react";
import CurrencyConverter from "./components/CurrencyConverter";
import CryptoConverter from "./components/CryptoConverter";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"currency" | "crypto">("currency");

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex flex-col">
      {/* Professional Navbar */}
      <div className="w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="https://daanny.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-gray-900 font-bold text-base group-hover:text-purple-600 transition-colors">
                  Daniel Isiyemi
                </p>
                <p className="text-gray-500 text-xs">Full-Stack Developer</p>
              </div>
            </a>

            {/* Portfolio Link */}
            <a
              href="https://yourportfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-purple-600 transition-colors group"
            >
              <span>Portfolio</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4">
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

        {/* Footer */}
        <div className="mt-8 flex items-center justify-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50" />
            <span className="font-medium">Live Rates</span>
          </div>
          <span className="text-gray-300">•</span>
          <span>2025</span>
          <span className="text-gray-300">•</span>
          <a
            href="https://github.com/daanny214/currency-converter"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-purple-600 transition-colors font-medium group"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 group-hover:scale-110 transition-transform"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span className="hidden sm:inline">Source</span>
          </a>
        </div>
      </main>
    </div>
  );
}
