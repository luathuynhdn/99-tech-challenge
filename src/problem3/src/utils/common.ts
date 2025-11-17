export const PRIORITY_MAP: Record<string, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
};

export const getPriority = (blockchain: string): number =>
  PRIORITY_MAP[blockchain] ?? -99;
