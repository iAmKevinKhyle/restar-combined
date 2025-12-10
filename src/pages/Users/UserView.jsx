import { Card, Descriptions, Skeleton, Tag, App, Button, Empty } from "antd";
import { useNavigate, useParams } from "react-router-dom";
// import placeholder from "../../assets/no-image-placeholder.png";
import PageHeader from "./../../components/PageHeader";
import { useFetch } from "../../hooks/useFetch";
import { getUser } from "../../api/usersHandler";
import { useEffect } from "react";
import dayjs from "dayjs";
import { EditOutlined } from "@ant-design/icons";
import { usePermission } from "../../hooks/usePermission";

const UserView = () => {
  const { id } = useParams();
  const { message } = App.useApp();
  const { data, loading, error } = useFetch(getUser, { id });
  const navigate = useNavigate();
  const { check } = usePermission();
  const canEdit = check("users.edit");

  useEffect(() => {
    if (data) {
      document.title = data ? `User - ${data.fullName}` : "View User";

      message.success("User data loaded successfully");
    }
  }, [data, message]);

  if (loading) {
    return (
      <>
        <PageHeader title={"View User"} showBack />
        <Skeleton.Node className="min-w-full min-h-[400px]" active />
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHeader title={"View User"} showBack />
        <Empty description={error.message} />
      </>
    );
  }

  // const profileSrc = data?.data?.profile
  //   ? URL.createObjectURL(data.data.profile)
  //   : placeholder;

  return (
    <>
      <PageHeader title={"View User"} showBack />
      <Card
        title={`User Details: ${data?.fullName}`}
        className="mx-auto shadow-md"
        extra={
          canEdit && (
            <Button
              icon={<EditOutlined />}
              onClick={() => {
                navigate(`/users/${id}/edit`);
              }}
            >
              Edit
            </Button>
          )
        }
      >
        <Descriptions column={1} bordered size="middle">
          {/* <Descriptions.Item label="User ID">{data?._id}</Descriptions.Item> */}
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
          <Descriptions.Item label="Created">
            {data?.createdBy?.fullName || "---"}
            <br />
            {dayjs(data?.createdAt).format("MM/DD/YYYY") || "---"}
          </Descriptions.Item>
          <Descriptions.Item label="Updated ">
            {data?.updatedBy?.fullName || "---"}
            <br />
            {dayjs(data?.updatedAt).format("MM/DD/YYYY") || "---"}
          </Descriptions.Item>
          {/* <Descriptions.Item label="Last Login">
            {data?.lastLogin ? data?.lastLogin : "Never"}
          </Descriptions.Item> */}
        </Descriptions>
      </Card>
    </>
  );
};

export default UserView;
