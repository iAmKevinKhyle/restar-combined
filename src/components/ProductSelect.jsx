import { Select } from "antd";
import categories from "../json/category.json";

const { Option } = Select;

function ProductSelect({ placeholder = "Select category", value, onChange, className = "" }) {
  return (
    <Select
      className={className}
      showSearch
      allowClear
      placeholder={placeholder}
      style={{ width: "100%" }}
      value={value ? value : null}
      onChange={onChange}
      filterOption={(input, option) =>
        (option?.children ?? "").toLowerCase().includes(input.toLowerCase())
      }
    >
      {categories.map((cat) => (
        <Option key={cat} value={cat}>
          {cat}
        </Option>
      ))}
    </Select>
  );
}

export default ProductSelect;
