import useSWR, { mutate } from "swr";
import { getAllProducts_Dropdown } from "../api/productHandler";

const STORAGE_KEY = "product_cache";
const minutes = 2;
const REFRESH_INTERVAL = minutes * 60 * 1000;

let cacheResetTimer = null;

const startCacheResetInterval = () => {
  if (cacheResetTimer) return;

  cacheResetTimer = setInterval(() => {
    console.log("🗑 Auto-clearing product cache...");
    localStorage.removeItem(STORAGE_KEY);
    mutate("products");
  }, REFRESH_INTERVAL);
};

const fetcher = async () => {
  const cached = localStorage.getItem(STORAGE_KEY);

  if (cached) {
    try {
      return JSON.parse(cached);
    // eslint-disable-next-line no-empty, no-unused-vars
    } catch (_) {}
  }

  const res = await getAllProducts_Dropdown();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(res.productList));

  return res.productList;
};

export const useProducts = () => {
  startCacheResetInterval();

  const { data, error, isLoading } = useSWR("products", fetcher, {
    refreshInterval: REFRESH_INTERVAL,
    revalidateOnFocus: true,
    dedupingInterval: 15000,
  });

  return {
    products: data || [],
    loading: isLoading,
    error,
  };
};

// ⬇⬇⬇ Manual refresh function
export const refreshProducts = () => {
  localStorage.removeItem(STORAGE_KEY);
  mutate("products");
};
