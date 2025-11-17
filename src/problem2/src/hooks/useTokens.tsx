import dayjs from "dayjs";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

import httpClient from "@configs/httpClient";
import type { PriceItem, Token } from "@models/tokenModel";

const BASE_IMAGE_URL =
  "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens";

interface UseTokenProps {
  onSuccess: (tokens: Token[]) => void;
}

const useToken = ({ onSuccess }: UseTokenProps) => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [reload, setReload] = useState(false);
  const [loading, setLoading] = useState(true);
  const [firstLoad, setFirstLoad] = useState(true);

  const loadTokens = async () => {
    try {
      setLoading(true);

      const res = await httpClient.get<PriceItem[]>("/prices.json");
      const mapped: Token[] =
        res.data
          ?.filter((p) => {
            const parsedPrice = parseFloat(p.price + "");
            return !isNaN(parsedPrice) && parsedPrice > 0;
          })
          .map((p) => ({
            id: p.currency + p.date,
            symbol: p.currency,
            price: p.price,
            currency: p.currency,
            date: p.date ? dayjs(p.date) : null,
            iconUrl: `${BASE_IMAGE_URL}/${p.currency}.svg`,
          })) || [];

      // Because of the data source, we need to filter duplicated currency
      const unique = Array.from(
        new Map(mapped.map((item) => [item.id, item])).values()
      );

      setTokens(unique);
      onSuccess(mapped);

      if (!firstLoad) toast.success("Reload tokens successfully.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch tokens. Please try again later.");
    } finally {
      setLoading(false);
      setFirstLoad(false);
    }
  };

  useEffect(() => {
    loadTokens();
  }, [reload]);

  return {
    reload: () => setReload((p) => !p),
    tokens,
    setTokens,
    loading,
  };
};

export default useToken;
