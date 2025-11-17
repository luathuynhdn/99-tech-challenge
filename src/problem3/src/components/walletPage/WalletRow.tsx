import React from "react";

interface WalletRowProps {
  currency: string;
  amount: number;
  usdValue: number;
  formattedAmount: string;
  className?: string;
}

const WalletRow: React.FC<WalletRowProps> = ({
  currency,
  amount,
  usdValue,
  formattedAmount,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-between px-3 py-2 border-b border-gray-200 ${className}`}
    >
      {/* Left: Token name */}
      <div className="flex flex-col">
        <span className="font-semibold text-gray-800">{currency}</span>
        <span className="text-xs text-gray-500">Amount: {formattedAmount}</span>
      </div>

      {/* Right: Values */}
      <div className="text-right">
        <div className="font-medium text-gray-900">${usdValue.toFixed(2)}</div>
        <div className="text-xs text-gray-500">{amount}</div>
      </div>
    </div>
  );
};

export default WalletRow;
