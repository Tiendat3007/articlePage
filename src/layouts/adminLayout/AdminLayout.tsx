import { Layout, Menu } from "antd";
import {
  UserOutlined,
  FileTextOutlined,
  ReadOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import "./style.css";
import HeaderComponent from "../../components/header/HeaderComponent";

interface AdminLayoutProps {
  children?: React.ReactNode;
}

const { Sider, Content } = Layout;

// 🧭 Menu sidebar admin
const items = [
  { key: "/admin/manager-user", icon: <UserOutlined />, label: "Manage Users" },
  { key: "/admin/manager-entries", icon: <FileTextOutlined />, label: "Manage Entries" },
  { key: "/admin/manager-article", icon: <ReadOutlined />, label: "Manage Article" },
  { key: "/login", icon: <LogoutOutlined />, label: "Log Out" },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick = (info: { key: string }) => {
    // ✅ Nếu click vào logout
    if (info.key === "/login") {
      if (confirm("Bạn có muốn đăng xuất admin không?")) {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
      }
      return;
    }

    navigate(info.key);
  };


  return (
    <div>
      <HeaderComponent />
      <Layout className="layout_main">
        <Sider className="sidebar_custom" width={200}>
          <Menu
            mode="inline"
            items={items}
            onClick={handleMenuClick}
            selectedKeys={[location.pathname]}
          />
        </Sider>

        <Layout className="content_layout">
          <Content style={{ padding: "20px", backgroundColor: "white" }}>
{location.pathname === "/admin" ? (
  <div
    style={{
      marginLeft: "200px",
      height: "80vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      color: "#333",
      marginRight:"250px",
    }}
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
      alt="Admin Logo"
      style={{ width: "120px", height: "120px", marginBottom: "20px" }}
    />

    <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>
      👋 Chào mừng bạn đến với{" "}
      <span style={{ color: "#1677ff", fontWeight: "600" }}>Admin Dashboard</span>
    </h1>

    <p style={{ fontSize: "1.1rem", color: "#555", marginBottom: "25px" }}>
      Quản lý người dùng, bài viết và nội dung của hệ thống tại đây.
    </p>

    <button
      onClick={() => navigate("/admin/manager-user")}
      style={{
        backgroundColor: "#1677ff",
        border: "none",
        color: "white",
        padding: "10px 22px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "1rem",
        transition: "0.3s",
      }}
      onMouseOver={(e) => {
        (e.target as HTMLButtonElement).style.backgroundColor = "#4096ff";
      }}
      onMouseOut={(e) => {
        (e.target as HTMLButtonElement).style.backgroundColor = "#1677ff";
      }}
    >
      🚀 Bắt đầu quản lý
    </button>
  </div>
) : (
  ""
)}

            {children}

            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </div>
  );
}
