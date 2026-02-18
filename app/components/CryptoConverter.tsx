"use client";

import { useState, useEffect } from "react";
import { CRYPTOCURRENCIES, POPULAR_CRYPTOS } from "../data/cryptocurrencies";
import { CURRENCIES, POPULAR_CURRENCIES } from "../data/currencies";

type CryptoRates = {
  [cryptoId: string]: {
    usd: number;
    eur: number;
    gbp: number;
    ngn: number;
    jpy: number;
    cad: number;
    aud: number;
  };
};

export default function CryptoConverter() {
  const [amount, setAmount] = useState("1");
  const [fromCrypto, setFromCrypto] = useState("bitcoin");
  const [toCurrency, setToCurrency] = useState("usd");
  const [rates, setRates] = useState<CryptoRates>({});
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<number | null>(null);

  // Search states
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  useEffect(() => {
    fetchRates();
  }, []);

  useEffect(() => {
    if (amount && rates[fromCrypto] && toCurrency) {
      const amountNum = parseFloat(amount);
      if (!isNaN(amountNum)) {
        const rate =
          rates[fromCrypto]?.[
            toCurrency as keyof (typeof rates)[typeof fromCrypto]
          ] || 0;
        setResult(amountNum * rate);
      }
    }
  }, [amount, fromCrypto, toCurrency, rates]);

  const fetchRates = async () => {
    setLoading(true);
    try {
      const cryptoIds = CRYPTOCURRENCIES.map((c) => c.id).join(",");
      const response = await fetch(`/api/crypto-rates?ids=${cryptoIds}`);
      const data = await response.json();

      if (data) {
        setRates(data);
      }
    } catch (error) {
      console.error("Failed to fetch crypto rates:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSwap = () => {
    // Crypto to fiat swap doesn't make sense, so we'll just swap between popular options
    const currentCrypto = fromCrypto;
    setFromCrypto(currentCrypto === "bitcoin" ? "ethereum" : "bitcoin");
  };

  const fromCryptoData = CRYPTOCURRENCIES.find((c) => c.id === fromCrypto);

  // Supported fiat currencies for crypto
  const supportedFiats = [
    {
      code: "usd",
      name: "US Dollar",
      country: "United States",
      flag: "🇺🇸",
      symbol: "$",
    },
    {
      code: "eur",
      name: "Euro",
      country: "European Union",
      flag: "🇪🇺",
      symbol: "€",
    },
    {
      code: "gbp",
      name: "Pound",
      country: "United Kingdom",
      flag: "🇬🇧",
      symbol: "£",
    },
    { code: "ngn", name: "Naira", country: "Nigeria", flag: "🇳🇬", symbol: "₦" },
    { code: "jpy", name: "Yen", country: "Japan", flag: "🇯🇵", symbol: "¥" },
    {
      code: "cad",
      name: "Dollar",
      country: "Canada",
      flag: "🇨🇦",
      symbol: "C$",
    },
    {
      code: "aud",
      name: "Dollar",
      country: "Australia",
      flag: "🇦🇺",
      symbol: "A$",
    },
  ];

  const toCurrencyData = supportedFiats.find((c) => c.code === toCurrency);

  const popularCryptosData = CRYPTOCURRENCIES.filter((c) =>
    POPULAR_CRYPTOS.includes(c.symbol),
  );

  const filteredFromCryptos = searchFrom
    ? CRYPTOCURRENCIES.filter(
        (c) =>
          c.name.toLowerCase().includes(searchFrom.toLowerCase()) ||
          c.symbol.toLowerCase().includes(searchFrom.toLowerCase()),
      )
    : CRYPTOCURRENCIES;

  const filteredToCurrencies = searchTo
    ? supportedFiats.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTo.toLowerCase()) ||
          c.code.toLowerCase().includes(searchTo.toLowerCase()) ||
          c.country.toLowerCase().includes(searchTo.toLowerCase()),
      )
    : supportedFiats;

  const currentRate =
    rates[fromCrypto]?.[
      toCurrency as keyof (typeof rates)[typeof fromCrypto]
    ] || 0;

  return (
    <div className="w-full max-w-lg px-4">
      {/* Main Card */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header with Gradient */}
        <div className="bg-linear-to-br from-orange-500 via-pink-500 to-purple-600 p-6 sm:p-8 text-white">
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
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">
            Crypto Converter
          </h1>
          <p className="text-white/80 text-center text-xs sm:text-sm">
            Convert 50+ cryptocurrencies to fiat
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
              className="w-full px-4 py-3 sm:px-5 sm:py-4 text-2xl sm:text-3xl text-gray-400 font-bold border-2 border-gray-200 rounded-2xl focus:border-orange-500 focus:outline-none transition-colors"
            />
          </div>

          {/* From Crypto */}
          <div className="mb-4">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              From Crypto
            </label>
            <div className="relative">
              <button
                onClick={() => setShowFromDropdown(!showFromDropdown)}
                className="w-full px-4 py-3 sm:py-4 text-base sm:text-lg text-gray-400 font-medium border-2 border-gray-200 rounded-2xl focus:border-orange-500 focus:outline-none transition-colors bg-white text-left flex items-center justify-between"
              >
                <span>
                  {fromCryptoData?.icon} {fromCryptoData?.symbol} -{" "}
                  {fromCryptoData?.name}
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

              {showFromDropdown && (
                <div className="absolute z-20 w-full mt-2 bg-white border-2  border-gray-200 rounded-2xl shadow-xl max-h-80 overflow-hidden">
                  <div className="p-3 border-b">
                    <input
                      type="text"
                      value={searchFrom}
                      onChange={(e) => setSearchFrom(e.target.value)}
                      placeholder="Search crypto..."
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-400 focus:border-orange-500 focus:outline-none"
                      autoFocus
                    />
                  </div>

                  <div className="overflow-y-auto max-h-64">
                    {filteredFromCryptos.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 text-sm">
                        No cryptocurrencies found
                      </div>
                    ) : (
                      <>
                        {!searchFrom && (
                          <div className="border-b">
                            <p className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                              Popular Cryptos
                            </p>
                            {popularCryptosData.map((crypto) => (
                              <button
                                key={crypto.id}
                                onClick={() => {
                                  setFromCrypto(crypto.id);
                                  setShowFromDropdown(false);
                                  setSearchFrom("");
                                }}
                                className="w-full px-4 py-3 text-left hover:bg-orange-50 text-gray-400 transition-colors flex items-center gap-2"
                              >
                                <span className="text-xl">{crypto.icon}</span>
                                <span className="text-sm font-medium">
                                  {crypto.symbol} - {crypto.name}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {!searchFrom && (
                          <p className="px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50">
                            All Cryptocurrencies
                          </p>
                        )}

                        {filteredFromCryptos.map((crypto) => (
                          <button
                            key={crypto.id}
                            onClick={() => {
                              setFromCrypto(crypto.id);
                              setShowFromDropdown(false);
                              setSearchFrom("");
                            }}
                            className="w-full px-4 py-3 text-left hover:bg-orange-50  text-gray-400 transition-colors flex items-center gap-2"
                          >
                            <span className="text-xl">{crypto.icon}</span>
                            <span className="text-sm font-medium">
                              {crypto.symbol} - {crypto.name}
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
              className="bg-linear-to-r from-orange-500 to-pink-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all active:scale-95"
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
              To Currency
            </label>
            <div className="relative">
              <button
                onClick={() => setShowToDropdown(!showToDropdown)}
                className="w-full px-4 py-3 sm:py-4 text-base sm:text-lg font-medium border-2 text-gray-400 border-gray-200 rounded-2xl focus:border-pink-500 focus:outline-none transition-colors bg-white text-left flex items-center justify-between"
              >
                <span>
                  {toCurrencyData?.flag} {toCurrency.toUpperCase()} -{" "}
                  {toCurrencyData?.country}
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

              {showToDropdown && (
                <div className="absolute z-20 w-full mt-2 bg-white border-2 border-gray-200 rounded-2xl shadow-xl max-h-80 overflow-hidden">
                  <div className="p-3 border-b">
                    <input
                      type="text"
                      value={searchTo}
                      onChange={(e) => setSearchTo(e.target.value)}
                      placeholder="Search currency..."
                      className="w-full px-3 py-2 text-sm border text-gray-400 border-gray-200 rounded-lg focus:border-pink-500 focus:outline-none"
                      autoFocus
                    />
                  </div>

                  <div className="overflow-y-auto max-h-64">
                    {filteredToCurrencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => {
                          setToCurrency(currency.code);
                          setShowToDropdown(false);
                          setSearchTo("");
                        }}
                        className="w-full px-4 py-3 text-left text-gray-400 hover:bg-pink-50 transition-colors flex items-center gap-2"
                      >
                        <span className="text-xl">{currency.flag}</span>
                        <span className="text-sm font-medium">
                          {currency.code.toUpperCase()} - {currency.country}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Exchange Rate */}
          {!loading && currentRate > 0 && (
            <div className="bg-linear-to-r from-orange-50 to-pink-50 rounded-2xl p-3 sm:p-4 mb-6 border border-orange-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl">
                    {fromCryptoData?.icon}
                  </span>
                  <div>
                    <p className="text-xs text-orange-600 font-medium">
                      Exchange Rate
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-orange-900">
                      1 {fromCryptoData?.symbol} = {toCurrencyData?.symbol}
                      {currentRate.toLocaleString()}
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

          {/* Result */}
          {result !== null && amount && (
            <div className="bg-linear-to-br from-orange-500 to-pink-600 rounded-3xl p-4 sm:p-6 text-white shadow-xl">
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
                {amount} {fromCryptoData?.symbol} = {result.toFixed(2)}{" "}
                {toCurrency.toUpperCase()}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Info Footer */}
      <div className="mt-4 text-center">
        <p className="text-xs sm:text-sm text-gray-500">
          ₿ Live crypto prices • Powered by CoinGecko
        </p>
      </div>

      {/* Click outside to close */}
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
