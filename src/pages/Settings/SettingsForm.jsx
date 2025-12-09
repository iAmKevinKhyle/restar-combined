import {
  Form,
  Input,
  Button,
  Divider,
  Card,
  Skeleton,
  Popconfirm,
  Empty,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";

const Settings = ({
  form,
  handleFinish,
  loading,
  error,
  // preview,
  // handleValuesChange,
  // showPreview,
  // togglePreview
}) => {
  if (loading)
    return <Skeleton.Node className="min-w-full min-h-[500px]" active />;
  if (error)
    return (
      <div className="mt-[300px]">
        <Empty
          description={error.message}
        />
      </div>
    );

  return (
    <div className="grid grid-cols-1 gap-4">
      <Card
        title="Configure Settings"
        // extra={
        //   <>
        //     <Button onClick={togglePreview} style={{ marginRight: 8 }}>
        //       {showPreview ? "Fold Preview" : "Unfold Preview"}
        //     </Button>
        //   </>
        // }
        className="mx-auto shadow-md"
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleFinish}
          // onValuesChange={handleValuesChange}
        >
          {/* Company Info */}
          <Divider orientation="left">Company Information</Divider>

          <Form.Item
            label="Company Name"
            name="companyName"
            rules={[{ required: true, message: "Company name is required" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Tagline" name="tagline">
            <Input />
          </Form.Item>

          <Form.Item label="Address" name="address">
            <Input.TextArea rows={2} />
          </Form.Item>

          <div className="flex flex-col md:flex-row gap-2">
            <Form.Item label="Phone" name="phone" className="w-full">
              <Input />
            </Form.Item>

            <Form.Item label="Email" name="email" className="w-full">
              <Input />
            </Form.Item>
          </div>

          <Form.Item label="Website" name="website">
            <Input />
          </Form.Item>

          <Divider orientation="left">Security</Divider>

          <Form.Item label="Default User Password" name="defaultPassword">
            <Input.Password placeholder="Default password for new users" />
          </Form.Item>

          <Divider orientation="left">POS Receipt</Divider>

          <Form.Item label="Receipt Header Text" name="receiptHeaderText">
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item label="Receipt Footer Text" name="receiptFooterText">
            <Input.TextArea rows={2} />
          </Form.Item>

          <Form.Item>
            <Popconfirm
              title="Confirm Save?"
              description="Are you sure you wwant to saved changed seeting?"
              okText="Yes"
              cancelText="No"
              onConfirm={() => form.submit()}
            >
              <Button type="primary" icon={<UploadOutlined />}>
                Save Settings
              </Button>
            </Popconfirm>
          </Form.Item>
        </Form>
      </Card>

      {/* {showPreview && (
        <Card title="Receipt Preview" className="shadow-md w-full">
          <div className="font-mono text-center p-4 border rounded">
            <h2 className="font-bold text-lg">
              {preview.companyName || "Company Name"}
            </h2>
            <p className="text-sm italic">{preview.tagline}</p>

            <Divider />

            <p className="text-xs">{preview.address}</p>
            <p className="text-xs">{preview.phone}</p>
            <p className="text-xs">{preview.email}</p>
            <p className="text-xs">{preview.website}</p>

            <Divider />

            <pre className="text-sm whitespace-pre-wrap">
              {preview.receiptHeaderText || "Receipt Header Sample Text"}
            </pre>

            <Divider />

            <div className="text-left text-sm">
              <p>Sample Item A .......... ₱100</p>
              <p>Sample Item B .......... ₱50</p>
              <Divider />
              <p className="font-bold">Total: ₱150</p>
            </div>

            <Divider />

            <pre className="text-sm whitespace-pre-wrap">
              {preview.receiptFooterText || "Thank you for shopping!"}
            </pre>
          </div>
        </Card>
      )} */}
    </div>
  );
};

export default Settings;
