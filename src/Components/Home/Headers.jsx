import {
  Input,
  Layout,
  Typography,
  Select,
  Tooltip,
  Space,
  Button,
  Popover,
  Badge,
} from "antd";

import {
  ShoppingCartOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Headers.css";

const { Title } = Typography;
const { Header } = Layout;
const { Search } = Input;
const { Option } = Select;

function Headers({ onSearch, onCategoryChange, cartCount, onLoginClick, onRegisterClick }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState("Deliver to Belagavi");
  const [locationVisible, setLocationVisible] = useState(false);

  const content = (
    <div style={{ width: 250 }}>
      <Select
        showSearch
        placeholder="Select your city"
        value={location.replace("Deliver to ", "")}
        onChange={(value) => {
          setLocation(`Deliver to ${value}`);
          setLocationVisible(false);
        }}
        style={{ width: "100%" }}
        optionFilterProp="children"
        filterOption={(input, option) =>
          option.children.toLowerCase().includes(input.toLowerCase())
        }
      >
        {[
          "Delhi",
          "Mumbai",
          "Bangalore",
          "Chennai",
          "Kolkata",
          "Hyderabad",
          "Pune",
          "Ahmedabad",
        ].map((city) => (
          <Option key={city} value={city}>
            {city}
          </Option>
        ))}
      </Select>
    </div>
  );

  return (
    <Header className="header-bar" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", flex: 1, gap: 16 }}>
        <Title level={3} className="header-title" style={{ margin: 0, whiteSpace: "nowrap" }}>
          Paps Store
        </Title>

        <Search
          placeholder="Search your products"
          enterButton
          onChange={(e) => onSearch(e.target.value)}
          style={{ flex: 1, minWidth: 200 }}
        />

        <Select
          placeholder="Select Category"
          defaultValue="all"
          onChange={onCategoryChange}
          className="category-filter"
          style={{ minWidth: 160 }}
        >
          <Option value="all">All</Option>
          <Option value="smartphones">Smartphones</Option>
          <Option value="laptops">Laptops</Option>
          <Option value="fragrances">Fragrances</Option>
          <Option value="skincare">Skincare</Option>
          <Option value="groceries">Groceries</Option>
        </Select>
      </div>

      <Space size="middle" wrap align="center" className="header-icons">
        <Popover
          content={content}
          title="Set your location"
          trigger="click"
          open={locationVisible}
          onOpenChange={setLocationVisible}
        >
          <Tooltip title={location}>
            <Button
              type="text"
              icon={<EnvironmentOutlined />}
              style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
            >
              <span className="location-text">{location}</span>
            </Button>
          </Tooltip>
        </Popover>

        <Tooltip title="Login">
          <Button type="text" icon={<UserOutlined />} onClick={onLoginClick} />
        </Tooltip>

        <Tooltip title="Orders">
          <Button type="text" icon={<FileTextOutlined />} onClick={()=> navigate("/orders")} />
        </Tooltip>

        <Tooltip title="Cart">
          <Badge count={cartCount} size="small">
            <Button
              type="text"
              icon={<ShoppingCartOutlined />}
              onClick={() => navigate("/cart")}
            />
          </Badge>
        </Tooltip>
      </Space>
    </Header>
  );
}

export default Headers;
