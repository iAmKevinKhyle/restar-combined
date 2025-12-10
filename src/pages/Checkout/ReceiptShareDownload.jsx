import { useParams } from "react-router-dom";
import { useEffect } from "react";
import usePrintReceipt from "../../hooks/usePrintReceipt";

export default function ReceiptShareDownload() {
  const { id } = useParams();
  const { printReceipt, ready } = usePrintReceipt(id);

  useEffect(() => {
    if (!id || !ready) return;
    printReceipt();
  }, [id, ready, printReceipt]);

  return (
    <div className="flex justify-center items-center h-screen">
      {ready ? (
        <h2>Your receipt download should begin shortly.</h2>
      ) : (
        <h2>Preparing your receipt...</h2>
      )}
    </div>
  );
}
