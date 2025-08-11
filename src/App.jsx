import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Layout } from "antd";

import Products from "./Components/Home/Products";
import Headers from "./Components/Home/Headers";
import Login from "./Components/Login";
import Location from "./Components/Home/Location";
import Cart from "./Components/Home/Cart";
import Register from "./Components/Register";
import Orders from "./Components/Orders";
import Payments from "./Components/Payments";

const { Content } = Layout;

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [cartItems, setCartItems] = useState([]);
  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);
  const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  // Modal handlers
  const handleLoginOpen = () => setIsLoginModalVisible(true);
  const handleLoginClose = () => setIsLoginModalVisible(false);
  const handleRegisterOpen = () => setIsRegisterModalVisible(true);
  const handleRegisterClose = () => setIsRegisterModalVisible(false);
  const handleSwitchToLogin = () => {
    setIsRegisterModalVisible(false);
    setIsLoginModalVisible(true);
  };
  const handleSwitchToRegister = () => {
    setIsLoginModalVisible(false);
    setIsRegisterModalVisible(true);
  };

  // Cart handlers
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const handleAddQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };


  const handlePaymentSuccess = (orderObject) => {
    setOrders((prevOrders) => [...prevOrders, orderObject]);
    setCartItems([]); 
  };

  return (
    <Layout>
      <Headers
        onSearch={setSearchTerm}
        onCategoryChange={setCategory}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onLoginClick={handleLoginOpen}
        onRegisterClick={handleRegisterOpen}
      />

      <Content style={{ padding: "20px" }}>
        <Routes>
          <Route
            path="/"
            element={
              <Products
                searchTerm={searchTerm}
                selectedCategory={category}
                cartItems={cartItems} 
                onAddToCart={handleAddToCart}
                onAddQuantity={handleAddQuantity}
                onDecreaseQuantity={handleDecreaseQuantity}
              />
            }
          />
          <Route path="/location" element={<Location />} />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                onAddQuantity={handleAddQuantity}
                onDecreaseQuantity={handleDecreaseQuantity}
                onRemoveFromCart={handleRemoveFromCart}
              />
            }
          />
          <Route
            path="/orders"
            element={<Orders orders={orders} />}
          />
          <Route
            path="/payments"
            element={
              <Payments
                cartItems={cartItems}
                onPaymentSuccess={handlePaymentSuccess}
                onCancel={() => navigate("/cart")}
              />
            }
          />
        </Routes>
      </Content>

      {/* Login & Register modals */}
      <Login
        open={isLoginModalVisible}
        onClose={handleLoginClose}
        onRegisterClick={handleSwitchToRegister}
      />
      <Register
        open={isRegisterModalVisible}
        onClose={handleRegisterClose}
        onLoginClick={handleSwitchToLogin}
      />
    </Layout>
  );
}

export default App;
