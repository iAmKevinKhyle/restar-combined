import { Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const PageHeader = ({ title, showBack = false }) => {
  const navigate = useNavigate();

  const handleBackButton = () => {
    navigate(-1)
  };

  return (
    <div className="flex items-center gap-2 mb-5">
      {showBack && (
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={handleBackButton}
          className="flex justify-start items-center"
        >
          Back
        </Button>
      )}

      <h1 className="text-2xl font-bold remove-mb-2 uppercase">{title}</h1>
    </div>
  );
};

export default PageHeader;
