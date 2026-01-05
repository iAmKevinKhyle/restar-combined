import { useEffect, useRef } from "react";

export default function useBarcodeScanner(onScan, minLength = 10) {
  const bufferRef = useRef("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore typing in inputs
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

      // Collect characters
      if (e.key.length === 1) {
        bufferRef.current += e.key;
        return;
      }

      // Scanner Enter
      if (e.key === "Enter") {
        const code = bufferRef.current;

        if (code.length >= minLength) {
          onScan(code);
        }

        bufferRef.current = ""; // reset buffer
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onScan, minLength]);
}
