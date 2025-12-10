import { Typography, theme, Divider } from "antd";
import Logo from "../../components/Logo";
import ThemeButton from "../../components/ThemeButton";
import Card from "antd/es/card/Card";
import { QRCodeCanvas } from "qrcode.react";
import { useEffect, useState } from "react";

const { Title, Text } = Typography;

export default function QrScanShareReceipt() {
  const [link, setLink] = useState(null);

  useEffect(() => {
    // Notify cashier that the customer screen is ready
    window.opener?.postMessage({ type: "READY" }, "*");

    const handler = (event) => {
      if (event.data.type === "SHOW_RECEIPT") {
        const url = window.location.origin;
        const id = event.data.invoiceId;
        console.log("Customer Page received:", id);

        setLink(
          `${url}/restar/receipt/${id}/share/download`
        );
      }
    };

    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  const {
    token: { colorBgBase, colorTextBase, colorBgContainer },
  } = theme.useToken();

  return (
    <div className="flex h-screen flex-col md:flex-row bg-gradient-to-br from-gray-50 to-gray-100">
      <div
        className="flex flex-col justify-center items-center text-center p-8 relative overflow-hidden"
        style={{ background: colorBgBase, width: "100%", height: "100vh" }}
      >
        <div className="relative z-10 flex flex-col items-center space-y-6 w-full max-w-[300px]">
          <Logo />
          <div className="space-y-2">
            <Title
              level={2}
              className="hidden md:block text-4xl font-bold drop-shadow-lg"
              style={{ color: colorTextBase }}
            >
              Restar System
            </Title>
            <Text
              className="text-xl font-light drop-shadow-md hidden md:block"
              style={{ color: colorTextBase }}
            >
              "Secure • Reliable • Efficient"
            </Text>
          </div>
          <Text
            className="text-lg font-semibold"
            style={{ color: colorTextBase }}
          >
            Welcome to Restar System Qr Scan Receipt Sharing
          </Text>
        </div>
      </div>

      {link && (
        <div
          className="flex flex-col justify-center items-center w-full h-full p-4 md:p-8"
          style={{ background: colorBgBase }}
        >
          <Card
            variant="bordered"
            className="w-full max-w-md aspect-square rounded-2xl shadow-xl flex items-center justify-center"
            style={{ background: colorBgContainer }}
          >
            <QRCodeCanvas value={link} size={350} level="Q" marginSize={1} />
          </Card>

          <Divider>OR</Divider>

          <Card
            variant="bordered"
            className="w-full max-w-md p-4 rounded-2xl shadow-xl text-center"
            style={{ background: colorBgContainer }}
          >
            <span className="-tracking-tighter italic font-bold wrap-anywhere">
              {link}
            </span>
          </Card>
        </div>
      )}
    </div>
  );
}
