import { useEffect, useState } from "react";

export default function useBarcodeScanner(onScan, delay = 50) {
  const [buffer, setBuffer] = useState("");

  useEffect(() => {
    let timeout;

    const handleKeyDown = (e) => {
      // Ignore if user is typing inside an input or textarea
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

      if (e.key.length === 1) {
        setBuffer((prev) => prev + e.key);

        clearTimeout(timeout);
        timeout = setTimeout(() => {
          if (buffer.length >= 4) {
            onScan(buffer);
          }
          setBuffer("");
        }, delay);
      }

      // Many scanners end with ENTER
      if (e.key === "Enter" && buffer.length >= 4) {
        onScan(buffer);
        setBuffer("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [buffer, onScan, delay]);
}
