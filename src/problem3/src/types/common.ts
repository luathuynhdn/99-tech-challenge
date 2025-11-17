export interface WalletBalance {
  currency: string;
  blockchain: string;
  amount: number;
}

export interface PrioritizedWalletBalance extends WalletBalance {
  priority: number;
}

export interface Prices {
  [currency: string]: number;
}

export interface BoxProps
  extends Omit<
    React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLDivElement>,
      HTMLDivElement
    >,
    "children"
  > {}
