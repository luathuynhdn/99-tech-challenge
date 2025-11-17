import type dayjs from "dayjs";

export interface PriceItem {
  currency: string;
  price: number;
  date: string; // Date ISO format
}

export interface Token {
  id: string;
  symbol: string;
  currency: string;
  price: number;
  iconUrl: string;
  date?: dayjs.Dayjs | null;
}
