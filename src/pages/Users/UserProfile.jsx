import { Card, Descriptions, Skeleton, Tag, App, Button, Empty } from "antd";
import PageHeader from "../../components/PageHeader";
import { useFetch } from "../../hooks/useFetch";
import { getUser, updateUserPassword } from "../../api/usersHandler";
import { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { EditOutlined } from "@ant-design/icons";
import UpdatePasswordModal from "./UserProfileChangePassword";
import { useAuth } from "../../context/AuthContext";

const UserProfile = () => {
  const user = JSON.parse(sessionStorage.getItem("userInfo"))
  const id = user?.id;
  const { message } = App.useApp();
  const { data, loading, error } = useFetch(getUser, { id });
  const [open, setOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const { isDefaultPassword } = useAuth();
  const hasShownMessage = useRef(false);


  const handleSubmit = async (values, resetForm) => {
    try {
      setModalLoading(true);

      const newValues = {
        password: values.confirmPassword,
      }

      const res = await updateUserPassword(id, newValues);

      // if (!res.success) {
      //   throw new Error("Failed to update password.")
      // }

      message.success(res.message || "Password updated successfully!");
      resetForm();
      setOpen(false);
    } catch (err) {
      message.error(err.message || "Failed to update password.");
    } finally {
      setModalLoading(false);
    }
  };

  useEffect(() => {
    if (data && !hasShownMessage.current) {
      document.title = data ? `Profile - ${data.fullName}` : "My Profile";

      message.success("Profile loaded successfully");

      // If password is default, open change password modal
      if (isDefaultPassword) {
        setOpen(true);
      }

      hasShownMessage.current = true;
    }
  }, [data, message, isDefaultPassword]);

  if (loading) {
    return (
      <>
        <PageHeader title={"My Profile"} showBack />
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHeader title={"My Profile"} showBack />
        <Empty description={error.message} />
      </>
    );
  }

  return (
    <div className="p-6 min-h-[90vh]">
      <PageHeader title={"My Profile"} showBack />
      <Card
        title={`Profile Details: ${data?.fullName}`}
        className="mx-auto shadow-md"
        extra={
          <Button
            icon={<EditOutlined />}
            onClick={() => setOpen(true)}
          >
            Change Password
          </Button>
        }
      >
        <Descriptions column={1} bordered size="middle">
          <Descriptions.Item label="User ID">{data?._id}</Descriptions.Item>
          <Descriptions.Item label="User No.">
            {data?.userNumber || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Username">
            {data?.username}
          </Descriptions.Item>
          <Descriptions.Item label="Full Name">
            {data?.fullName}
          </Descriptions.Item>
          <Descriptions.Item label="Role">
            <Tag
              color={data?.role === "admin" ? "red" : "blue"}
              className="capitalize"
            >
              {data?.role}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Status">
            <Tag
              color={data?.status === "active" ? "green" : "volcano"}
              className="capitalize"
            >
              {data?.status}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Created By">{data?.createdBy?.fullName || "---"}</Descriptions.Item>
          <Descriptions.Item label="Created At">
            {dayjs(data.createdAt).format("MM/DD/YYYY") || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Updated By">{data?.updatedBy?.fullName || "---"}</Descriptions.Item>
          <Descriptions.Item label="Updated At">
            {dayjs(data.updatedAt).format("MM/DD/YYYY") || "---"}
          </Descriptions.Item>
          {/* <Descriptions.Item label="Last Login">
            {data?.lastLogin ? data?.lastLogin : "Never"}
          </Descriptions.Item> */}
        </Descriptions>
      </Card>

      <UpdatePasswordModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        loading={modalLoading}
        isDefaultPassword={isDefaultPassword}
      />
    </div>
  );
};

export default UserProfile;
