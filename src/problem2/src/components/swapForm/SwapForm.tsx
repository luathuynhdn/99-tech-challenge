import { useState, useMemo } from "react";

import useToken from "@/hooks/useTokens";
import type { Token } from "@models/tokenModel";
import CommonInput from "@components/common/CommonInput";
import TokenDropdown from "@components/common/TokenDropdown";
import { twMerge } from "tailwind-merge";

export default function SwapForm() {
  const [from, setFrom] = useState<string | number>("");
  const [to, setTo] = useState<string | number>("");
  const [amount, setAmount] = useState<string>("");
  const [errorFrom, setErrorFrom] = useState("");

  const onLoadSuccess = (ts: Token[]) => {
    if (ts.length >= 2) {
      let existed = 0;

      ts.forEach((t) => {
        if (t.id === from || t.id === to) existed++;
      });

      if (existed >= 2) return;

      setFrom(ts[0].id);
      setTo(ts[1].id);
      setErrorFrom("");
    }
  };

  const { tokens, loading, reload } = useToken({ onSuccess: onLoadSuccess });

  const fromToken = useMemo(
    () => tokens.find((t) => t.id === from),
    [tokens, from]
  );
  const toToken = tokens.find((t) => t.id === to);

  const rate = useMemo(() => {
    if (!fromToken || !toToken) return 0;
    return fromToken.price / toToken.price;
  }, [fromToken, toToken]);

  const swapDirection = () => {
    setFrom((prev) => {
      setTo(prev);
      return to;
    });
  };

  const onChangeFrom = (e: string) => {
    if (e === null || e === undefined || !/^\d+(\.\d+)?$/.test(e)) {
      setErrorFrom("Please enter a valid positive number.");
    } else if (parseFloat(e) < 0.000001) {
      setErrorFrom("Minimum value is 0.000001");
    } else {
      setErrorFrom("");
    }

    setAmount(e);
  };

  return (
    <>
      <div className="flex gap-1 justify-center items-center mb-6">
        <h2 className="text-xl font-semibold text-center">Currency Swap</h2>
        <button
          className={twMerge(
            `flex items-center justify-center size-6 rounded-lg bg-indigo-600
          hover:bg-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg
            active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-400
            text-white font-semibold hover:scale-105 cursor-pointer`
          )}
          onClick={() => reload()}
        >
          <span
            className={twMerge(
              "transition-transform duration-500",
              loading ? "animate-spin" : ""
            )}
          >
            &#x21bb;
          </span>
        </button>
      </div>

      <div className="px-4 pt-4 pb-2 rounded-xl border bg-white shadow-sm">
        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <div className="flex-1">
            <TokenDropdown
              tokens={tokens}
              selected={from}
              onSelect={setFrom}
              label="From"
              loading={loading}
            />
          </div>
          <div className="flex-1">
            <CommonInput
              label="Amount"
              value={amount}
              onChange={onChangeFrom}
              type="number"
              placeholder="0.0"
              inputMode="decimal"
              name="amount"
              step="0.01"
              tabIndex={1}
              debounce={300}
              error={errorFrom}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center my-2">
        <button
          onClick={swapDirection}
          className={twMerge(`
              p-2 rounded-full bg-indigo-600 text-white shadow cursor-pointer 
              hover:bg-indigo-700 transition transform hover:scale-105
              active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-400
              `)}
          type="button"
        >
          ⇅
        </button>
      </div>

      <div className="px-4 pt-4 pb-2 rounded-xl border bg-white shadow-sm">
        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <div className="flex-1">
            <TokenDropdown
              tokens={tokens}
              selected={to}
              onSelect={setTo}
              label="To"
              loading={loading}
            />
          </div>
          <div className="flex-1">
            <CommonInput
              label="Estimated Receive"
              value={
                amount && rate && !errorFrom
                  ? (parseFloat(amount) * rate).toFixed(6)
                  : "0.0"
              }
              type="number"
              onChange={() => {}}
              placeholder="0.0"
              disabled
              name="to"
              step="0.01"
              tabIndex={1}
              classes={
                {
                  // container: "fl"
                }
              }
            />
          </div>
        </div>
      </div>
      <div className="text-sm text-center text-gray-600 my-4 min-h-6">
        {fromToken && toToken && (
          <>
            1 <b>{fromToken.symbol}</b> (
            {fromToken.date?.format("YYYY-MM-DD HH:mm")}) = {rate.toFixed(6)}{" "}
            <b>{toToken.symbol}</b> ({toToken.date?.format("YYYY-MM-DD HH:mm")})
          </>
        )}
      </div>
    </>
  );
}
