import { Layout, Menu, theme } from "antd";
import {
  DashboardOutlined,
  TeamOutlined,
  CalendarOutlined,
  LogoutOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import React from "react";

const { Header, Sider, Content } = Layout;

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // ✅ mapping path -> menu key (chuẩn cho mọi route con)
  const selectedKey = React.useMemo(() => {
    const path = location.pathname;

    if (path.startsWith("/admin/doctors")) return "doctors";
    if (path.startsWith("/admin/appointments")) return "appointments";
    if (path.startsWith("/admin/patients")) return "patients";
    return "dashboard";
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true }); // ✅ tốt hơn: tránh back quay lại admin
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        style={{ position: "sticky", top: 0, height: "100vh", overflow: "auto" }} // ✅ menu trái “dính”
      >
        <div
          style={{
            height: 48,
            margin: 16,
            borderRadius: 8,
            background: "rgba(255,255,255,0.15)",
            display: "flex",
            alignItems: "center",
            paddingLeft: 12,
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Hospital Admin
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={[
            {
              key: "dashboard",
              icon: <DashboardOutlined />,
              label: "Dashboard",
              onClick: () => navigate("/admin/dashboard"),
            },
            {
              key: "appointments",
              icon: <CalendarOutlined />,
              label: "Appointments",
              onClick: () => navigate("/admin/appointments"),
            },
            {
              key: "patients",
              icon: <UserOutlined />,
              label: "Patients",
              onClick: () => navigate("/admin/patients"),
            },
            {
              key: "doctors",
              icon: <TeamOutlined />,
              label: "Doctors",
              onClick: () => navigate("/admin/doctors"),
            },
          ]}
        />
      </Sider>

      <Layout style={{ minWidth: 0 }}>
        <Header
          style={{
            background: colorBgContainer,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 16px",
            position: "sticky",
            top: 0,
            zIndex: 10,
            borderBottom: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ fontWeight: 600 }}>Hospital Management</div>

          <div
            style={{
              cursor: "pointer",
              display: "flex",
              gap: 8,
              alignItems: "center",
              userSelect: "none",
            }}
            onClick={handleLogout}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleLogout()}
          >
            <LogoutOutlined /> Logout
          </div>
        </Header>

        <Content style={{ margin: 16, minWidth: 0 }}>
          <div
            style={{
              padding: 16,
              minHeight: "calc(100vh - 64px - 32px)", // header + margins
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              overflow: "auto",
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
