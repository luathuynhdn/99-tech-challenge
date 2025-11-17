import { useEffect, useState } from "react";

import type { Prices } from "../types/common";

const MOCK_DATA: Prices = {
  // Osmosis ecosystem
  OSMO: 0.88,
  ATOM: 8.95,

  // Ethereum ecosystem
  ETH: 3450.12,
  USDC: 1.0,

  // Arbitrum ecosystem
  ARB: 0.92,
  GMX: 42.33,

  // Zilliqa ecosystem
  ZIL: 0.02,
  gZIL: 17.5,

  // Neo ecosystem
  NEO: 13.1,
  bNEO: 14.0,

  // Other
  BTC: 100000,
  SOL: 145.8,
};

const usePrices = () => {
  const [prices, setPrices] = useState<Prices>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // fetch balances mock
    const fetchBalances = async () => {
      try {
        setLoading(true);

        const data = await new Promise<Prices>((resolve) =>
          setTimeout(() => {
            resolve(MOCK_DATA);
          }, 1000)
        );

        setPrices(data);
      } catch (error) {
        console.error("Failed to fetch prices: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBalances();
  }, []);

  return { prices, loading };
};

export default usePrices;
