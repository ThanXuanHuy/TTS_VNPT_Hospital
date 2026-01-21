import { Button, Checkbox, Form, Input, Typography } from "antd";
import {
  UserOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import "../../styles/login.css";
import header from "../../assets/logo.png";
import footer from "../../assets/image.png";
type LoginValues = {
  username: string;
  password: string;
  remember?: boolean;
};

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from || "/admin/dashboard";
  const onFinish = (values: LoginValues) => {
    console.log("login:", values);
    localStorage.setItem("token", "mock-token");
    navigate(from, { replace: true });
  };

  return (
    <div className="login">
      {/* LEFT */}
      <div className="login__left">
        {/* HEADER */}
        <div className="login__leftHeader">
          <img src={header} alt="VNPT" className="login__leftLogo" />
          <div className="login__leftHeaderText">
            <div className="login__leftTitle">VNPT EMR</div>
            <div className="login__leftSub">
              PHẦN MỀM QUẢN LÝ HỆ THỐNG THÔNG TIN BỆNH VIỆN
            </div>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className="login__leftCenter">
          <img src={footer} alt="VNPT HIS" className="login__leftImage"/>
        </div>

        {/* FOOTER */}
        <div className="login__leftFooter">
          <div>TẬP ĐOÀN BƯU CHÍNH VIỄN THÔNG VIỆT NAM</div>
          <div>Website: <b>http://vnpt.vn</b></div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="login__right">
        <div className="login__card">
          <Typography.Title level={3} className="login__cardTitle">
            Đăng nhập hệ thống
          </Typography.Title>
          <div className="login__subtitle">
            Vui lòng nhập thông tin tài khoản cán bộ nhân viên.
          </div>

          <Form<LoginValues> layout="vertical" requiredMark={false} onFinish={onFinish} initialValues={{ remember: true }}>
            <Form.Item
              label="Tài khoản / Email"
              name="username"
              rules={[{ required: true, message: "Vui lòng nhập tài khoản hoặc email" }]}
            >
              <Input
                size="large"
                prefix={<UserOutlined />}
                placeholder="Nhập mã nhân viên hoặc email"
                className="login__input"
              />
            </Form.Item>

            <div className="login__passwordRow">
              <div className="login__passwordLabel">Mật khẩu</div>
              <a className="login__forgot" href="#" onClick={(e) => e.preventDefault()}>
                Quên mật khẩu?
              </a>
            </div>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="••••••••"
                className="login__input"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked" className="login__remember">
              <Checkbox>Ghi nhớ đăng nhập</Checkbox>
            </Form.Item>

            <Button type="primary" htmlType="submit" size="large" className="login__submit">
              Đăng Nhập
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
