import { useState, useRef } from "react";
import { Card, Input, Button, Select, Typography } from "antd";
import {
  BarcodeOutlined,
  ThunderboltOutlined,
  CloseOutlined,
  MinusOutlined,
} from "@ant-design/icons";

export default function FloatingDraggableScannerTester({ onScan }) {
  const [barcode, setBarcode] = useState("");
  const [format, setFormat] = useState("EAN-13");
  const [isSimulating, setIsSimulating] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const widgetRef = useRef(null);
  const pos = useRef({ x: 20, y: 80, offsetX: 0, offsetY: 0 });

  // --- DRAGGING ---
  const onMouseDown = (e) => {
    const widget = widgetRef.current;
    pos.current.offsetX = e.clientX - widget.offsetLeft;
    pos.current.offsetY = e.clientY - widget.offsetTop;

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  const onMouseMove = (e) => {
    const widget = widgetRef.current;
    widget.style.left = e.clientX - pos.current.offsetX + "px";
    widget.style.top = e.clientY - pos.current.offsetY + "px";
  };

  const onMouseUp = () => {
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  };

  // --- BARCODE GENERATION ---
  const generateBarcode = () => {
    const bcl = ["81623580921775437", "88218376568000", "921635521536217", "8127863678213", "871723872189735", "41024124512333", "4800011144412340", "4800119222225", "4807770270017", "4800011144448"]

    // if (format === "EAN-13") {
    //   return String(Math.floor(Math.random() * 1e13)).padStart(13, "0");
    // }
    // if (format === "UPC") {
    //   return String(Math.floor(Math.random() * 1e12)).padStart(12, "0");
    // }
    // return "CODE128-" + Math.floor(Math.random() * 99999);

    const selectedBCL = bcl[Math.floor(Math.random() * bcl.length)];
    return selectedBCL;
  };

  const simulateScan = () => {
    const code = generateBarcode();
    setBarcode("");
    setIsSimulating(true);

    const chars = code.split("");
    let index = 0;

    const interval = setInterval(() => {
      setBarcode((prev) => prev + chars[index]);
      index++;

      if (index === chars.length-1) {
        clearInterval(interval);

        setTimeout(() => {
          setIsSimulating(false);
          onScan && onScan(code);
        }, 100);
      }
    }, 35);
  };

  return (
    <div
      ref={widgetRef}
      style={{
        position: "fixed",
        left: pos.current.x,
        top: pos.current.y,
        zIndex: 9999,
        width: 350,
        cursor: "grab",
      }}
    >
      <Card
        styles={{ body: { padding: collapsed ? 0 : 16 } }}
        style={{
          borderRadius: 12,
          background: "#1f1f1f",
          color: "white",
          boxShadow: "0 6px 18px rgba(0,0,0,0.4)",
        }}
        title={
          <div
            onMouseDown={onMouseDown}
            style={{
              cursor: "grab",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: "white",
              fontWeight: 500,
            }}
          >
            <span>
              <BarcodeOutlined /> Scanner Tester
            </span>

            <div style={{ display: "flex", gap: 12 }}>
              <MinusOutlined
                style={{ color: "#aaa", cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setCollapsed((c) => !c);
                }}
              />

              <CloseOutlined
                style={{ color: "#aaa", cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  widgetRef.current.style.display = "none";
                }}
              />
            </div>
          </div>
        }
      >
        {!collapsed && (
          <>
            <Typography.Text style={{ color: "#ddd" }}>
              Simulate barcode scanner input.
            </Typography.Text>

            <Select
              value={format}
              onChange={setFormat}
              style={{ width: "100%", marginTop: 10 }}
              options={[
                { label: "EAN-13 (Retail)", value: "EAN-13" },
                { label: "UPC (US Retail)", value: "UPC" },
                { label: "Code128", value: "Code128" },
              ]}
            />

            <Input
              value={barcode}
              disabled={isSimulating}
              placeholder="Scanner output..."
              size="large"
              onChange={(e) => setBarcode(e.target.value)}
              style={{
                marginTop: 10,
                fontSize: 20,
                letterSpacing: 1.5,
                background: "#141414",
                color: "white",
              }}
            />

            <Button
              block
              type="primary"
              icon={<ThunderboltOutlined />}
              size="large"
              onClick={simulateScan}
              style={{ marginTop: 15, background: "#1677ff" }}
            >
              Simulate Scan
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
