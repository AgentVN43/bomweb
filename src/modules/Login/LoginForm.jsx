import { Form, Input, Button } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

export default function LoginForm({ onSubmit, loading }) {
  return (
    <Form
      name="login"
      className="max-w-sm w-full bg-white p-6 rounded-lg shadow-md"
      onFinish={onSubmit}
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Đăng nhập</h2>

      <Form.Item
        name="email"
        rules={[{ required: true, message: "Vui lòng nhập email đăng nhập" }]}
      >
        <Input
          prefix={<UserOutlined />}
          placeholder="Tên đăng nhập"
          size="large"
        />
      </Form.Item>

      <Form.Item
        name="password"
        rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
      >
        <Input.Password
          prefix={<LockOutlined />}
          placeholder="Mật khẩu"
          size="large"
        />
      </Form.Item>

      <Button
        type="primary"
        htmlType="submit"
        loading={loading}
        className="w-full"
        size="large"
      >
        Đăng nhập
      </Button>
    </Form>
  );
}
