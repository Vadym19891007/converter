"use client";

import { useState, useEffect } from "react";

const API_URL = "https://api.frankfurter.app/latest";
//https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD

interface IRates {
  [key: string]: string;
}

type Error = null | string;

export default function Home() {
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [error, setError] = useState<Error>(null);
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function getCurrencies() {
      setIsLoading(true);
      try {
        const res = await fetch(API_URL);

        const data = await res.json();

        const base: string = data.base;

        const rates: string[] = Object.keys(data.rates);

        setCurrencies([base, ...rates]);
      } catch {
        setError("Failed to fetch currencies");
      }
      setIsLoading(false);
    }
    getCurrencies();
  }, []);

  async function convertCurencies(): Promise<void> {
    if (isNaN(Number(amount))) {
      setError("Amount must be a number");
      return;
    }
    setError("");
    setIsLoading(true);
    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );

      const data = await res.json();

      setResult(data.rates[toCurrency]);
    } catch {
      setError("Failed to convert currencies");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center  font-sans bg-blue-400">
      <div className="w-auto md:w-auto h-[300px] bg-white ">
        <h1 className="text-blue-600 text-base md:text-2xl font-bold text-center p-5">
          Currency Exchange Calculator
        </h1>
        <div className="mx-5 my-1 flex flex-col items-center space-y-2 justify-around  md:flex-row md:justify-around md:items-center m-0 gap-2">
          <input
            className="min-w-[150px] md:w-fit border border-gray-600 rounded-[5px] m-0 placeholder:text-gray-400 px-2 text-gray-400 "
            type="text"
            placeholder="Amount"
            onChange={(e) => setAmount(e.target.value)}
            value={amount}
          />
          <select
            className="min-w-[237px] md:w-fit border border-gray-600 rounded-[5px] placeholder:text-gray-400 m-0 px-2 text-gray-400"
            onChange={(e) => setFromCurrency(e.target.value)}
            value={fromCurrency}
          >
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="text-gray-700">→</span>
          <select
            className="min-w-[237px] w-auto border border-gray-600 rounded-[5px] placeholder:text-gray-400 px-2 text-gray-400 m-0"
            onChange={(e) => setToCurrency(e.target.value)}
            value={toCurrency}
          >
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => convertCurencies()}
          className="w-[200px] md:w-[430px] bg-blue-600 text-amber-50 block m-auto mt-2 cursor-pointer"
        >
          Convert
        </button>
        {error && (
          <p className="text-red-600 m-auto mt-3 text-center">{error}</p>
        )}
        {isLoading && (
          <p className="text-yellow-600 m-auto mt-3 text-center">Convert...</p>
        )}
        <div className="m-auto w-[200px] my-4 md:w-[400px] md:my-15 text-green-500 text-center">
          {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
        </div>
      </div>
    </div>
  );
}
