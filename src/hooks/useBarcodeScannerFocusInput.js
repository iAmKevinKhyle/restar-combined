import { useEffect, useRef } from "react";

export default function useBarcodeScannerFocusInput({
  targetRef,        // ref to the input you want to detect scanner input on
  minLength = 6,    // minimum length for a valid scan
  timeout = 50,     // max gap (ms) between characters
  onScan,           // callback(scannedValue)
}) {
  const buffer = useRef("");
  const lastTime = useRef(0);

  useEffect(() => {
    const handler = (e) => {
      if (document.activeElement !== targetRef.current) return; // only when input is focused

      const now = Date.now();
      if (now - lastTime.current > timeout) {
        buffer.current = "";
      }

      buffer.current += e.key;
      lastTime.current = now;

      // When ENTER is pressed → barcode scanners usually end with Enter
      if (e.key === "Enter") {
        const value = buffer.current.replace("Enter", "");
        if (value.length >= minLength) {
          onScan(value);
        }
        buffer.current = "";
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [targetRef, minLength, timeout, onScan]);
}
