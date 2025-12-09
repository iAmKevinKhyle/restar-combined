import { Form, theme, App } from "antd";
import { changeSettings, getSettings } from "../../api/settingsHandler";
import { useFetch } from "../../hooks/useFetch";
import { useEffect } from "react";
import SettingsForm from "./SettingsForm";
import { useRefresh } from './../../hooks/useRefresh';

const Settings = () => {
  const [form] = Form.useForm();
  const {
    token: { colorBgBase },
  } = theme.useToken();
  const { message } = App.useApp();
  const { key, refresh } = useRefresh();
  const { data, loading, error } = useFetch(getSettings, { key });

  // const [preview, setPreview] = useState({
  //   companyName: "",
  //   tagline: "",
  //   address: "",
  //   phone: "",
  //   email: "",
  //   website: "",
  //   receiptHeaderText: "",
  //   receiptFooterText: "",
  // });
  // const [showPreview, setShowPreview] = useState(true);

  // const togglePreview = () => setShowPreview(!showPreview);

  const handleFinish = async (values) => {
    try {
      const res = await changeSettings(values);

      if (!res.success) {
        throw new Error(res.messages || "Changing settings details has failed!")
      }

      refresh();
      message.success(res.message || "Settings details has been updated successfully!")
    } catch (error) {
      console.error(error);
      message.error(error.message || "Something went when updating the settings!");
    }
  };

  // const handleValuesChange = (_, allValues) => {
  //   setPreview(allValues);
  // };

  useEffect(() => {
    if (data?.data) {
      const s = data.data;

      const initialValues = {
        companyName: s.companyName,
        tagline: s.tagline,
        address: s.address,
        phone: s.phone,
        email: s.email,
        website: s.website,
        defaultPassword: s.defaultPassword,
        receiptHeaderText: s.receiptHeaderText,
        receiptFooterText: s.receiptFooterText,
      };

      form.setFieldsValue(initialValues);
      // setPreview(initialValues);
    }
  }, [data, form]);

  return (
    <div className="p-6 min-h-full" style={{ backgroundColor: colorBgBase }}>
      <SettingsForm
        form={form}
        handleFinish={handleFinish}
        loading={loading}
        error={error}
        // preview={preview}
        // handleValuesChange={handleValuesChange}
        // showPreview={showPreview}
        // togglePreview={togglePreview}
      />
    </div>
  );
};

export default Settings;
