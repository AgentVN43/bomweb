import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button, Drawer, Layout, Menu } from "antd";
import {
  SettingOutlined,
  CustomerServiceOutlined,
  ContainerOutlined,
  FileSyncOutlined,
  DashboardOutlined,
  CreditCardOutlined,
  MenuOutlined,
  ShopOutlined,
  WalletOutlined,
  ReconciliationOutlined,
} from "@ant-design/icons";

import logoIcon from "@/style/images/logo-icon.svg";
import logoText from "@/style/images/logo-text.svg";

const { Sider } = Layout;

function Sidebar({
  collapsible = false,
  isMobile = false,
  role,
  onMenuItemClick,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentPath, setCurrentPath] = useState(
    location.pathname === "/" ? "admin" : location.pathname.slice(1)
  );

  // Menu cấu hình theo role
  const menuItems = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
      roles: ["admin", "agent", "customer"],
    },
    {
      key: "customer",
      icon: <CustomerServiceOutlined />,
      label: "Customers",
      roles: ["admin", "agent"],
    },
    {
      key: "invoice",
      icon: <ContainerOutlined />,
      label: "Invoices",
      roles: ["admin", "agent"],
    },
    {
      key: "quote",
      icon: <FileSyncOutlined />,
      label: "Quotes",
      roles: ["admin"],
    },
    {
      key: "payment",
      icon: <CreditCardOutlined />,
      label: "Payments",
      roles: ["admin"],
    },
    {
      key: "paymentMode",
      icon: <WalletOutlined />,
      label: "Payment Mode",
      roles: ["admin"],
    },
    {
      key: "taxes",
      icon: <ShopOutlined />,
      label: "Taxes",
      roles: ["admin"],
    },
    {
      key: "generalSettings",
      icon: <SettingOutlined />,
      label: "Settings",
      roles: ["admin"],
    },
    {
      key: "about",
      icon: <ReconciliationOutlined />,
      label: "About",
      roles: ["admin", "agent", "customer"],
    },
  ];

  // Filter menu items based on role
  const filteredMenuItems = menuItems.filter((item) => {
    // If role is not defined, show all items for debugging
    if (!role) {
      console.log("No role provided, showing all menu items");
      return true;
    }
    const included = item.roles.includes(role);
    console.log(`Menu item ${item.key}: role=${role}, included=${included}`);
    return included;
  });

  useEffect(() => {
    console.log("Sidebar role:", role);
    console.log("Menu items:", menuItems);
    console.log("Filtered menu items:", filteredMenuItems);

    if (location.pathname === "/") {
      setCurrentPath("dashboard");
    } else {
      setCurrentPath(location.pathname.slice(1));
    }
  }, [location, role, filteredMenuItems]);

  return (
    <Sider
      collapsible={collapsible}
      collapsed={collapsible}
      width={256}
      style={{
        overflow: "auto",
        height: "100vh",
        position: isMobile ? "absolute" : "relative",
        bottom: "20px",
        ...(!isMobile && {
          left: "20px",
          top: "20px",
        }),
      }}
      theme="light"
    >
      <div
        className="logo"
        onClick={() => navigate("/")}
        style={{
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          padding: "10px",
        }}
      >
        <img src={logoIcon} alt="Logo" style={{ height: "40px" }} />
        {!collapsible && (
          <img
            src={logoText}
            alt="Logo"
            style={{ marginLeft: "10px", height: "38px" }}
          />
        )}
      </div>

      <div style={{ padding: "10px" }}>
        {filteredMenuItems.length === 0 && (
          <div style={{ color: "red", fontSize: "12px" }}>
            No menu items available for role: {role || "undefined"}
          </div>
        )}
        <Menu
          mode="inline"
          theme="light"
          selectedKeys={[currentPath]}
          items={filteredMenuItems}
          style={{ width: 256 }}
          onClick={({ key }) => {
            // Set the current path to the clicked menu item
            setCurrentPath(key);
            // Communicate with the parent component
            if (onMenuItemClick) {
              onMenuItemClick(key);
            }
            console.log("Menu item clicked:", key);
          }}
        />
      </div>
    </Sider>
  );
}

function MobileSidebar({ role, onMenuItemClick }) {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button
        type="text"
        size="large"
        onClick={() => setVisible(true)}
        className="mobile-sidebar-btn"
        style={{ marginLeft: 25 }}
      >
        <MenuOutlined style={{ fontSize: 18 }} />
      </Button>
      <Drawer
        width={250}
        placement="left"
        closable={false}
        onClose={() => setVisible(false)}
        open={visible}
      >
        <Sidebar
          collapsible={false}
          isMobile={true}
          role={role}
          onMenuItemClick={onMenuItemClick}
        />
      </Drawer>
    </>
  );
}

export { Sidebar, MobileSidebar };
