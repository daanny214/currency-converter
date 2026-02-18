"use client";

import { useState, useEffect } from "react";
import { CURRENCIES, POPULAR_CURRENCIES } from "../data/currencies";

type ExchangeRates = {
  [key: string]: number;
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("NGN");
  const [rates, setRates] = useState<ExchangeRates>({});
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<number | null>(null);

  // Search states
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  useEffect(() => {
    fetchRates(fromCurrency);
  }, [fromCurrency]);

  useEffect(() => {
    if (amount && rates[toCurrency]) {
      const amountNum = parseFloat(amount);
      if (!isNaN(amountNum)) {
        const rate = rates[toCurrency] || 1;
        setResult(amountNum * rate);
      }
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  const fetchRates = async (base: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/exchange-rates?base=${base}`);
      const data = await response.json();

      if (data.rates) {
        setRates(data.rates);
      }
    } catch (error) {
      console.error("Failed to fetch rates:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const currentRate = rates[toCurrency] || 0;
  const fromCurrencyData = CURRENCIES.find((c) => c.code === fromCurrency);
  const toCurrencyData = CURRENCIES.find((c) => c.code === toCurrency);

  const popularCurrenciesData = CURRENCIES.filter((c) =>
    POPULAR_CURRENCIES.includes(c.code),
  );

  // Filter currencies based on search
  const filteredFromCurrencies = searchFrom
    ? CURRENCIES.filter(
        (c) =>
          c.name.toLowerCase().includes(searchFrom.toLowerCase()) ||
          c.code.toLowerCase().includes(searchFrom.toLowerCase()) ||
          c.country.toLowerCase().includes(searchFrom.toLowerCase()),
      )
    : CURRENCIES;

  const filteredToCurrencies = searchTo
    ? CURRENCIES.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTo.toLowerCase()) ||
          c.code.toLowerCase().includes(searchTo.toLowerCase()) ||
          c.country.toLowerCase().includes(searchTo.toLowerCase()),
      )
    : CURRENCIES;

  return (
    <div className="w-full max-w-lg px-4">
      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header with Gradient */}
        <div className="bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 p-6 sm:p-8 text-white">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 sm:p-4 rounded-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-8 sm:h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">
            Currency Converter
          </h1>
          <p className="text-white/80 text-center text-xs sm:text-sm">
            Check live rates for 160+ currencies
          </p>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">
          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full px-4 py-3 sm:px-5 sm:py-4 text-2xl sm:text-3xl text-gray-400 font-bold border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>

          {/* From Currency */}
          <div className="mb-4">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              From
            </label>
            <div className="relative">
              {/* Selected Currency Display */}
              <button
                onClick={() => setShowFromDropdown(!showFromDropdown)}
                className="w-full px-4 py-3 sm:py-4 text-base sm:text-lg font-medium text-gray-400 border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:outline-none transition-colors bg-white text-left flex items-center justify-between"
              >
                <span>
                  {fromCurrencyData?.flag} {fromCurrency} -{" "}
                  {fromCurrencyData?.name}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-5 h-5 text-gray-400 transition-transform ${showFromDropdown ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown */}
              {showFromDropdown && (
                <div className="absolute z-20 w-full mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-xl max-h-80 overflow-hidden">
                  {/* Search */}
                  <div className="p-3 border-b">
                    <input
                      type="text"
                      value={searchFrom}
                      onChange={(e) => setSearchFrom(e.target.value)}
                      placeholder="Search currency..."
                      className="w-full px-3 py-2 text-sm border text-gray-400 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
                      autoFocus
                    />
                  </div>

                  {/* Currency List */}
                  <div className="overflow-y-auto max-h-64">
                    {filteredFromCurrencies.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 text-sm">
                        No currencies found
                      </div>
                    ) : (
                      <>
                        {!searchFrom && (
                          <div className="border-b">
                            <p className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                              Popular Currencies
                            </p>
                            {popularCurrenciesData.map((currency) => (
                              <button
                                key={currency.code}
                                onClick={() => {
                                  setFromCurrency(currency.code);
                                  setShowFromDropdown(false);
                                  setSearchFrom("");
                                }}
                                className="w-full px-4 py-3 text-left text-gray-400 hover:bg-indigo-50 transition-colors flex items-center gap-2"
                              >
                                <span className="text-xl">{currency.flag}</span>
                                <span className="text-sm font-medium">
                                  {currency.code} - {currency.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {!searchFrom && (
                          <p className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                            All Currencies
                          </p>
                        )}

                        {filteredFromCurrencies.map((currency) => (
                          <button
                            key={currency.code}
                            onClick={() => {
                              setFromCurrency(currency.code);
                              setShowFromDropdown(false);
                              setSearchFrom("");
                            }}
                            className="w-full px-4 py-3 text-left hover:bg-indigo-50 text-gray-400 transition-colors flex items-center gap-2"
                          >
                            <span className="text-xl">{currency.flag}</span>
                            <span className="text-sm font-medium">
                              {currency.code} - {currency.country}
                            </span>
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center -my-2 relative z-10">
            <button
              onClick={handleSwap}
              className="bg-linear-to-r from-indigo-500 to-purple-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </button>
          </div>

          {/* To Currency */}
          <div className="mb-6">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              To
            </label>
            <div className="relative">
              {/* Selected Currency Display */}
              <button
                onClick={() => setShowToDropdown(!showToDropdown)}
                className="w-full px-4 py-3 sm:py-4 text-base sm:text-lg text-gray-400 font-medium border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors bg-white text-left flex items-center justify-between"
              >
                <span>
                  {toCurrencyData?.flag} {toCurrency} - {toCurrencyData?.name}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-5 h-5 text-gray-400 transition-transform ${showToDropdown ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown */}
              {showToDropdown && (
                <div className="absolute z-20 w-full mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-xl max-h-80 overflow-hidden">
                  {/* Search */}
                  <div className="p-3 border-b">
                    <input
                      type="text"
                      value={searchTo}
                      onChange={(e) => setSearchTo(e.target.value)}
                      placeholder="Search currency..."
                      className="w-full px-3 py-2 text-sm border text-gray-400 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                      autoFocus
                    />
                  </div>

                  {/* Currency List */}
                  <div className="overflow-y-auto max-h-64">
                    {filteredToCurrencies.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 text-sm">
                        No currencies found
                      </div>
                    ) : (
                      <>
                        {!searchTo && (
                          <div className="border-b">
                            <p className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                              Popular Currencies
                            </p>
                            {popularCurrenciesData.map((currency) => (
                              <button
                                key={currency.code}
                                onClick={() => {
                                  setToCurrency(currency.code);
                                  setShowToDropdown(false);
                                  setSearchTo("");
                                }}
                                className="w-full px-4 py-3 text-left hover:bg-purple-50 text-gray-400 transition-colors flex items-center gap-2"
                              >
                                <span className="text-xl">{currency.flag}</span>
                                <span className="text-sm font-medium">
                                  {currency.code} - {currency.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {!searchTo && (
                          <p className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                            All Currencies
                          </p>
                        )}

                        {filteredToCurrencies.map((currency) => (
                          <button
                            key={currency.code}
                            onClick={() => {
                              setToCurrency(currency.code);
                              setShowToDropdown(false);
                              setSearchTo("");
                            }}
                            className="w-full px-4 py-3 text-left hover:bg-purple-50 text-gray-400 transition-colors flex items-center gap-2"
                          >
                            <span className="text-xl">{currency.flag}</span>
                            <span className="text-sm font-medium">
                              {currency.code} - {currency.name}
                            </span>
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Exchange Rate */}
          {!loading && currentRate > 0 && (
            <div className="bg-linear-to-r from-indigo-50 to-purple-50 rounded-2xl p-3 sm:p-4 mb-6 border border-indigo-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl">
                    {fromCurrencyData?.flag}
                  </span>
                  <div>
                    <p className="text-xs text-indigo-600 font-medium">
                      Exchange Rate
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-indigo-900">
                      1 {fromCurrency} = {currentRate.toFixed(4)} {toCurrency}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Last updated: {new Date().toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <span className="text-xl sm:text-2xl">
                  {toCurrencyData?.flag}
                </span>
              </div>
            </div>
          )}

          {/* Result - FIXED RESPONSIVE */}
          {result !== null && amount && (
            <div className="bg-linear-to-br from-green-500 to-emerald-600 rounded-3xl p-4 sm:p-6 text-white shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs sm:text-sm font-semibold opacity-90">
                  Converted Amount
                </p>
                <div className="bg-white/20 px-2 sm:px-3 py-1 rounded-full">
                  <p className="text-xs font-bold">LIVE</p>
                </div>
              </div>
              <div className="flex items-baseline gap-2 mb-2 overflow-hidden">
                <span className="text-2xl sm:text-4xl shrink-0">
                  {toCurrencyData?.flag}
                </span>
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black truncate">
                  {toCurrencyData?.symbol}
                  {result.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <p className="text-xs sm:text-sm opacity-90 truncate">
                {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Info Footer */}
      <div className="mt-4 text-center">
        <p className="text-xs sm:text-sm text-gray-500">
          💱 Real-time rates • Updated every hour
        </p>
      </div>

      {/* Click outside to close dropdowns */}
      {(showFromDropdown || showToDropdown) && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => {
            setShowFromDropdown(false);
            setShowToDropdown(false);
          }}
        />
      )}
    </div>
  );
}
