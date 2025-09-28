import { useSelector } from "react-redux";
import { Layout, Menu, Typography } from "antd";
import {
  UserOutlined,
  DashboardOutlined,
  SettingOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

export default function MainLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector((state) => state.auth);
  const role = user?.role || "guest";

  // 📌 Danh sách menu theo role
  const menuItemsByRole = {
    admin: [
      {
        key: "dashboard",
        icon: <DashboardOutlined />,
        label: <Link to="/admin">Dashboard</Link>,
      },
      {
        key: "/people",
        icon: <TeamOutlined />,
        label: <Link to="/people">Peoples</Link>,
      },
      {
        key: "/companies",
        icon: <TeamOutlined />,
        label: <Link to="/companies">Companies</Link>,
      },
      {
        key: "/clients",
        icon: <TeamOutlined />,
        label: <Link to="/clients">Clients</Link>,
      },
      {
        key: "users",
        icon: <TeamOutlined />,
        label: "User Management",
        children: [
          {
            key: "list-users",
            label: <Link to="/admin/users">List Users</Link>,
          },
          {
            key: "add-user",
            label: <Link to="/admin/users/add">Add User</Link>,
          },
        ],
      },
      {
        key: "settings",
        icon: <SettingOutlined />,
        label: <Link to="/admin/settings">Settings</Link>,
      },
    ],
    agent: [
      {
        key: "dashboard",
        icon: <DashboardOutlined />,
        label: <Link to="/agent">Dashboard</Link>,
      },
      {
        key: "customers",
        icon: <UserOutlined />,
        label: "Customers",
        children: [
          {
            key: "list-customers",
            label: <Link to="/agent/customers">List Customers</Link>,
          },
          {
            key: "add-customer",
            label: <Link to="/agent/customers/add">Add Customer</Link>,
          },
        ],
      },
    ],
    customer: [
      {
        key: "dashboard",
        icon: <DashboardOutlined />,
        label: <Link to="/customer">Dashboard</Link>,
      },
      {
        key: "profile",
        icon: <UserOutlined />,
        label: <Link to="/customer/profile">Profile</Link>,
      },
    ],
  };

  // 📌 Menu sẽ thay đổi theo role
  const menuItems = useMemo(() => menuItemsByRole[role] || [], [role]);

  // 📌 State cho menu selected
  const [selectedKeys, setSelectedKeys] = useState([]);

  useEffect(() => {
    setSelectedKeys([location.pathname]);
  }, [location]);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* HEADER */}
      <Header
        style={{
          background: "#fff",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        <div
          style={{ cursor: "pointer", fontWeight: "bold", fontSize: "18px" }}
          onClick={() => navigate("/")}
        >
          🚀 NEXT GEN ERP
        </div>
        <Text>
          Hello <b>{user?.name || "Guest"}</b>
        </Text>
      </Header>

      <Layout>
        {/* SIDEBAR */}
        <Sider
          width="15%"
          theme="light"
          style={{
            borderRight: "1px solid #f0f0f0",
            paddingTop: "20px",
          }}
        >
          <Menu
            mode="inline"
            selectedKeys={selectedKeys}
            defaultOpenKeys={menuItems.map((item) => item.key)}
            style={{ height: "100%", borderRight: 0 }}
            items={menuItems}
          />
        </Sider>

        {/* CONTENT */}
        <Layout style={{ padding: "20px" }}>
          <Content
            style={{
              background: "#fff",
              padding: 20,
              minHeight: 280,
              borderRadius: "8px",
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}
