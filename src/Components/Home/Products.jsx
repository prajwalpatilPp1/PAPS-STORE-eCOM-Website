import { useEffect, useState } from "react";
import { Card, Row, Col, Button, Space } from "antd";
import Banner from "./Banner";

function Products({ searchTerm, selectedCategory, cartItems = [], onAddToCart, onAddQuantity, onDecreaseQuantity }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        let url = "https://dummyjson.com/products";
        if (selectedCategory !== "all") {
          url = `https://dummyjson.com/products/category/${selectedCategory}`;
        }
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    fetchProducts();
  }, [selectedCategory]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getQuantity = (productId) => {
    const item = cartItems.find((item) => item.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <>
      <Banner />
      <Row gutter={[16, 16]}>
        {filteredProducts.map((product) => {
          const quantity = getQuantity(product.id);

          return (
            <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
              <Card
                className="product-container"
                title={product.title}
                bodyStyle={{ padding: "12px" }}
                style={{ height: "320px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                cover={
                  <div style={{ height: 140, display: "flex", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
                    <img
                      alt={product.title}
                      src={product.thumbnail}
                      style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
                    />
                  </div>
                }
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <p style={{ margin: 0, fontWeight: "bold" }}>Price: ${product.price}</p>

                  {quantity === 0 ? (
                    <Button
                      style={{ marginLeft: "auto" }}
                      type="dashed"
                      onClick={() => onAddToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  ) : (
                    <Space size="small" style={{ marginLeft: "auto" }}>
                      <Button onClick={() => onDecreaseQuantity(product.id)}>-</Button>
                      <span>{quantity}</span>
                      <Button onClick={() => onAddQuantity(product.id)}>+</Button>
                    </Space>
                  )}
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>
    </>
  );
}

export default Products;
