import { useMemo } from "react";

import WalletRow from "./WalletRow";
import usePrices from "@hooks/usePrices";
import { getPriority } from "@/utils/common";
import useWalletBalances from "@hooks/useWalletBalances";
import type { BoxProps, PrioritizedWalletBalance } from "@/types/common";

interface Props extends BoxProps {}

const WalletPage: React.FC<Props> = (props) => {
  const { balances } = useWalletBalances();
  const { prices } = usePrices();

  // Compute balances with priority and filter out invalid ones
  const sortedBalances: PrioritizedWalletBalance[] = useMemo(() => {
    return balances
      .map((balance) => ({
        ...balance,
        priority: getPriority(balance.blockchain),
      }))
      .filter((b) => b.priority > -99 && b.amount > 0) // only positive balances
      .sort((a, b) => b.priority - a.priority); // descending priority
  }, [balances]);

  const rows = useMemo(() => {
    return sortedBalances.map((balance) => {
      const usdValue = (prices[balance.currency] ?? 0) * balance.amount;
      return (
        <WalletRow
          currency={balance.currency}
          key={balance.currency} // stable unique key
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={balance.amount.toFixed(4)}
        />
      );
    });
  }, [sortedBalances, prices]);

  return (
    <div className="border border-indigo-200 rounded-2xl" {...props}>
      {rows}
    </div>
  );
};

export default WalletPage;
