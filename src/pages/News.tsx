import React from 'react';
import { Typography, Row, Col, Card, Tag, Button } from 'antd';
import { CalendarOutlined, ArrowRightOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const News: React.FC = () => {
  const newsItems = [
    { title: 'iPhone 16 Pro: Cuộc cách mạng camera?', date: '05/05/2026', category: 'Tin đồn', img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=500' },
    { title: 'Top 10 phụ kiện Mac không thể thiếu', date: '04/05/2026', category: 'Hướng dẫn', img: 'https://images.unsplash.com/photo-1517336714468-b39798f91811?q=80&w=500' },
    { title: 'Apple công bố doanh thu kỉ lục quý 1', date: '03/05/2026', category: 'Kinh doanh', img: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=500' },
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="text-center space-y-4 max-w-2xl mx-auto py-10">
        <Title level={1} className="font-extrabold tracking-tight">Tin tức Apple & Công nghệ</Title>
        <Text className="text-gray-400 text-lg">Cập nhật nhanh nhất các thông tin mới nhất từ thế giới Apple.</Text>
      </div>

      <Row gutter={[32, 48]}>
        {newsItems.map((item, idx) => (
          <Col xs={24} md={8} key={idx}>
            <Card 
              hoverable 
              className="rounded-3xl border-none shadow-sm overflow-hidden group h-full flex flex-col"
              cover={<img src={item.img} alt={item.title} className="h-48 object-cover group-hover:scale-110 transition-transform duration-500" />}
            >
              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex justify-between items-center">
                  <Tag className="rounded-full px-3 py-0 border-none font-bold bg-blue-50 text-blue-600 uppercase text-[10px]">{item.category}</Tag>
                  <Text className="text-gray-400 text-xs flex items-center gap-1"><CalendarOutlined /> {item.date}</Text>
                </div>
                <Title level={4} className="group-hover:text-blue-600 transition-colors line-clamp-2 h-14 !mt-0 !mb-0 font-bold">{item.title}</Title>
                <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
                  <Button type="link" className="p-0 font-bold text-gray-500 group-hover:text-blue-600">Đọc tiếp</Button>
                  <ArrowRightOutlined className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default News;
