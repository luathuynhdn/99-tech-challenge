import { useEffect, useState } from "react";

import type { WalletBalance } from "../types/common";

const MOCK_DATA: WalletBalance[] = [
  // High priority (100)
  { currency: "OSMO", blockchain: "Osmosis", amount: 12.45 },
  { currency: "ATOM", blockchain: "Osmosis", amount: 3.89 },

  // Priority 50
  { currency: "ETH", blockchain: "Ethereum", amount: 1.245 },
  { currency: "USDC", blockchain: "Ethereum", amount: 250.0 },

  // Priority 30
  { currency: "ARB", blockchain: "Arbitrum", amount: 98.12 },
  { currency: "GMX", blockchain: "Arbitrum", amount: 4.22 },

  // Priority 20 (Zilliqa)
  { currency: "ZIL", blockchain: "Zilliqa", amount: 5200 },
  { currency: "gZIL", blockchain: "Zilliqa", amount: 0.88 },

  // Priority 20 (Neo)
  { currency: "NEO", blockchain: "Neo", amount: 15.33 },
  { currency: "bNEO", blockchain: "Neo", amount: 2.17 },

  // Default / unknown priority (-99)
  { currency: "BTC", blockchain: "Bitcoin", amount: 0.0021 },
  { currency: "SOL", blockchain: "Solana", amount: 5.44 },
];

const useWalletBalances = () => {
  const [balances, setBalances] = useState<WalletBalance[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // fetch balances mock
    const fetchBalances = async () => {
      try {
        setLoading(true);

        const data = await new Promise<WalletBalance[]>((resolve) =>
          setTimeout(() => {
            resolve(MOCK_DATA);
          }, 1000)
        );

        setBalances(data);
      } catch (error) {
        console.error("Failed to fetch balances: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBalances();
  }, []);

  return { balances, loading };
};

export default useWalletBalances;
