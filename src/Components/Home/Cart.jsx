import { Button } from "antd";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

const Cart = ({ cartItems, onRemoveFromCart, onAddQuantity, onDecreaseQuantity }) => {
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleBuyNow = () => {
    if(cartItems.length === 0)
    {
      alert("Redirecting to payment gateway...");
      return;
    }

    navigate("/payments");

  };

  const handleViewOrders = () => {
    navigate("/orders");
  };

  return (
    <div className="cart">
      <h2>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div className="cart-item" key={index}>
              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-image"
              />
              <div className="cart-details">
                <h3>{item.title}</h3>
                <p className="cart-desc">{item.description}</p>
                <p className="cart-price">₹{item.price}</p>
                <div className="quantity-control">
                  <Button onClick={() => onReduceQuantity(item.id)}>-</Button>
                  <span className="quantity">{item.quantity}</span>
                  <Button onClick={() => onAddQuantity(item.id)}>+</Button>
                </div>
                <Button
                  danger
                  onClick={() => onRemoveFromCart(item.id)}
                  style={{ marginTop: "10px" }}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <strong>Total:</strong> ₹{totalPrice}
          </div>

          <div className="action-buttons">
            <Button type="primary" onClick={handleBuyNow}>
              Buy Now
            </Button>
            <Button type="default" onClick={handleViewOrders}>
              View Orders
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
