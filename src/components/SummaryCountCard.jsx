import { Card, theme } from "antd";

const SummaryCountCard = ({ title, value, icon, color }) => {
  const {
    token: { colorTextLabel },
  } = theme.useToken();

  return (
    <Card
      variant="bordered"
      className="shadow-md rounded-2xl"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3
            className="text-lg font-semibold"
            style={{ color: colorTextLabel }}
          >
            {title}
          </h3>
          <p className="text-2xl font-bold" style={{ color: colorTextLabel }}>
            {value}
          </p>
        </div>
        <div className="rounded-lg flex aspect-square p-3 text-5xl" style={{ color: color }}>
          {icon}
        </div>
      </div>
    </Card>
  );
};

export default SummaryCountCard;
