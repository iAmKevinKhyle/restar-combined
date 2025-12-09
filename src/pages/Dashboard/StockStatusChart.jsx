import { Card } from "antd";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Dynamic color generator (auto generates new colors per status)
const generateColor = (index) => {
  const palette = [
    "#52c41a", "#ff4d4f", "#1677ff", "#faad14", "#722ed1",
    "#13c2c2", "#eb2f96", "#5cdbd3", "#b37feb", "#ffc53d"
  ];
  return palette[index % palette.length];
};

const StockStatusChart = ({ data }) => {
  const stockStatus = data?.stockStatus || [];

  // Prepare data for Recharts
  const chartData = stockStatus.map((item, index) => ({
    name: item._id,
    value: item.count,
    color: generateColor(index),
  }));

  return (
    <Card title="Stock Status Overview" className="rounded-2xl shadow-md">
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              label={({ name, value }) => `${name}: ${value}`}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="#fff"
                  strokeWidth={2}
                />
              ))}
            </Pie>

            <Tooltip formatter={(value) => `${value} items`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default StockStatusChart;
