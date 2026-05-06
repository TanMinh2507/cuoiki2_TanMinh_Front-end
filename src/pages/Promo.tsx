import React from 'react';
import { Typography, Row, Col, Card, Button, Input } from 'antd';
import { FireFilled, RocketOutlined, GiftOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Promo: React.FC = () => {
  return (
    <div className="space-y-12 pb-20">
      <section className="bg-gradient-to-r from-red-500 to-orange-500 rounded-[40px] p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-6">
          <div className="bg-white/20 backdrop-blur-md rounded-full px-4 py-1 inline-flex items-center gap-2 text-sm font-bold border border-white/30 italic">
            <FireFilled className="text-yellow-400" /> SIÊU ƯU ĐÃI THÁNG 5
          </div>
          <Title level={1} className="!text-white !mb-0 font-extrabold text-5xl md:text-7xl leading-tight">Mùa hè rực rỡ.<br />Giá giảm cực sâu.</Title>
          <Text className="text-white/80 text-xl block">Giảm đến 5.000.000đ cho iPhone 15 Series và nhiều quà tặng hấp dẫn khác.</Text>
          <div className="pt-4">
            <Button size="large" className="rounded-full px-12 h-14 font-extrabold text-red-500 bg-white border-none shadow-xl hover:scale-105 transition-all">Săn deal ngay</Button>
          </div>
        </div>
        <RocketOutlined className="absolute right-[-10%] top-[-10%] text-[400px] text-white opacity-10 rotate-12" />
      </section>

      <Row gutter={[24, 24]}>
        {[
          { title: 'Tặng ốp lưng MagSafe', desc: 'Cho mọi đơn hàng iPhone 15 Pro Max', icon: <GiftOutlined />, color: 'bg-blue-50 text-blue-600' },
          { title: 'Giảm 50% AirPods 3', desc: 'Khi mua kèm MacBook M3', icon: <FireFilled />, color: 'bg-red-50 text-red-600' },
          { title: 'Gói bảo hành vàng', desc: 'Tặng kèm khi mua Apple Watch Ultra 2', icon: <RocketOutlined />, color: 'bg-purple-50 text-purple-600' },
        ].map((item, idx) => (
          <Col xs={24} md={8} key={idx}>
            <Card className="rounded-3xl border-none shadow-sm h-full hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center text-3xl`}>{item.icon}</div>
                <Title level={4} className="!mb-1 font-bold">{item.title}</Title>
                <Text className="text-gray-400 font-medium">{item.desc}</Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <section className="bg-gray-100 rounded-[40px] p-12 text-center space-y-6">
        <Title level={3} className="font-extrabold">Đăng ký nhận bản tin khuyến mãi</Title>
        <Text className="text-gray-400 block max-w-lg mx-auto">Đừng bỏ lỡ các đợt flash sale và mã giảm giá độc quyền chỉ dành cho thành viên TMshop.</Text>
        <div className="flex max-w-md mx-auto gap-3 pt-4">
          <Input placeholder="Email của bạn" className="rounded-full h-12 px-6 border-none" />
          <Button type="primary" className="!bg-black rounded-full h-12 px-8 font-bold">Đăng ký</Button>
        </div>
      </section>
    </div>
  );
};

export default Promo;
