import { Modal, Form, Input, Button, Typography } from "antd";
import { Link, useNavigate } from "react-router-dom";


function Register({ open, onClose, onLoginClick }) {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(values);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(values));
    onClose();
    navigate("/");
  };

  return (
    <Modal title="Register" open={open} footer={null} onCancel={onClose}>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="Name" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>Register</Button>
        </Form.Item>
      </Form>
      <Button type="link" onClick={onLoginClick} block>
  Already registered? Login here
</Button>


    </Modal>
  );
}

export default Register;
