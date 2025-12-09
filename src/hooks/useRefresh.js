import { useState } from "react";

export const useRefresh = () => {
  const [key, setKey] = useState(0);
  const refresh = () => setKey(prev => prev + 1);
  return { key, refresh };
};
