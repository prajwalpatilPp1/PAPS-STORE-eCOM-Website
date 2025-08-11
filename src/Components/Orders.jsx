import { Card } from "antd";

const Orders = ({ orders }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <Card
            key={order.id}
            title={`Order ID: ${order.id}`}
            style={{ marginBottom: "16px", borderRadius: "8px" }}
          >
            <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Payment ID:</strong> {order.paymentId}</p>
            <p><strong>Total Amount:</strong> ₹{order.totalAmt.toFixed(2)}</p>

            <h4>Items:</h4>
            {order.items.map((item) => (
              <div key={item.id} style={{ marginBottom: "8px" }}>
                <p><strong>{item.title}</strong> (Qty: {item.quantity})</p>
                <p>Price: ₹{item.price}</p>
              </div>
            ))}
          </Card>
        ))
      )}
    </div>
  );
};

export default Orders;
