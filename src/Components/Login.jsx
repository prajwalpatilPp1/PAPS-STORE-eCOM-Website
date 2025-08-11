import { Modal, Form, Input, Button, Typography } from "antd";
import { useNavigate } from "react-router-dom";


function Login({ open, onClose, onRegisterClick }) {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === values.email && u.password === values.password
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      onClose();
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <Modal title="Login" open={open} footer={null} onCancel={onClose}>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Login
          </Button>
        </Form.Item>
      </Form>
      <Button type="link" onClick={onRegisterClick} block>
        Not registered? Register here
      </Button>
    </Modal>
  );
}

export default Login;
