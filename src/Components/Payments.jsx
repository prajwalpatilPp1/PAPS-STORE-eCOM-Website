import { useState } from "react";
import { Modal, Button, List, Typography, Divider } from "antd";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

function Payments({ cartItems = [], onPaymentSuccess, onCancel }) {
  const [visible, setVisible] = useState(true); // show modal on mount
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (s, it) => s + (it.price || 0) * (it.quantity || 1),
    0
  );

  const handleClose = () => {
    setVisible(false);
    if (onCancel) onCancel();
    else navigate("/cart");
  };

  const handlePay = () => {
    if (cartItems.length === 0) {
      setVisible(false);
      navigate("/cart");
      return;
    }

    setProcessing(true);

    const orderObject = {
      id: Date.now(),
      items: cartItems,
      totalAmt: +total.toFixed(2),
      date: new Date().toISOString(),
      status: "paid",
      paymentId: "TXN" + Math.floor(Math.random() * 1000000),
    };

    setTimeout(() => {
      setProcessing(false);
      if (onPaymentSuccess) onPaymentSuccess(orderObject);
      setVisible(false);
      navigate("/orders");
    }, 1400);
  };

  return (
    <Modal
      open={visible}
      onCancel={handleClose}
      footer={null}
      centered
      styles={{
        body: {borderRadius: 8},
        mask: {backgroundColor: "rgba(0,0,0,0.55"}
      }}
      destroyOnHidden={true}
    >
      <div style={{ maxWidth: 640 }}>
        <Title level={4} style={{ marginBottom: 8 }}>
          Payment
        </Title>

        <List
          dataSource={cartItems}
          locale={{ emptyText: "No items in cart" }}
          renderItem={(item) => (
            <List.Item key={item.id ?? item.title}>
              <List.Item.Meta
                avatar={
                  <img
                    src={item.thumbnail || item.image}
                    alt={item.title || item.name}
                    style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 6 }}
                  />
                }
                title={item.title || item.name}
                description={
                  <div>
                    ₹{(item.price || 0)} × {item.quantity || 1} ={" "}
                    <b>₹{(((item.price || 0) * (item.quantity || 1))).toFixed(2)}</b>
                  </div>
                }
              />
            </List.Item>
          )}
        />

        <Divider />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Text strong>Total</Text>
          <Text strong>₹{total.toFixed(2)}</Text>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
          <Button onClick={handleClose} disabled={processing}>
            Cancel
          </Button>
          <Button type="primary" onClick={handlePay} loading={processing}>
            {processing ? "Processing..." : "Pay Now"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default Payments;
