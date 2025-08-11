import React from "react";
import { Carousel, Card, Typography } from "antd";

const { Title, Paragraph } = Typography;

const Banner = () => {

  return (
    
    <Carousel autoplay>
      <div>
        <Card style={{ textAlign: 'center', height: '300px', background: '#f0f2f5' }}>
          <Title>Welcome To Your Store</Title>
          <Paragraph>
            Discover the Best Trending Products Based on Your Mood 🎯
          </Paragraph>
        </Card>
      </div>
      <div>
        <Card style={{ textAlign: 'center', height: '300px', background: '#e6f7ff' }}>
          <Title>Mood-Based Shopping</Title>
          <Paragraph>
            Shop what you feel – Calm, Party, Professional, and more!
          </Paragraph>
        </Card>
      </div>
    </Carousel>
  );
};

export default Banner;
