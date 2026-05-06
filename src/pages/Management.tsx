import React from 'react';
import { Typography, Table, Button, Space, Tag, Card, Row, Col, Statistic } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ShoppingOutlined, UserOutlined, ArrowUpOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Management: React.FC = () => {
  const dataSource = [
    { key: '1', name: 'iPhone 15 Pro Max', stock: 45, price: 34990000, category: 'iPhone', status: 'In Stock' },
    { key: '2', name: 'MacBook Air M3', stock: 12, price: 27990000, category: 'Mac', status: 'In Stock' },
    { key: '3', name: 'AirPods Pro 2', stock: 89, price: 5490000, category: 'AirPods', status: 'In Stock' },
    { key: '4', name: 'iPad Pro M4', stock: 5, price: 28990000, category: 'iPad', status: 'Low Stock' },
  ];

  const columns = [
    { title: 'Tên Sản Phẩm', dataIndex: 'name', key: 'name', render: (text: string) => <Text className="font-bold">{text}</Text> },
    { title: 'Danh mục', dataIndex: 'category', key: 'category' },
    { title: 'Giá', dataIndex: 'price', key: 'price', render: (price: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price) },
    { title: 'Tồn kho', dataIndex: 'stock', key: 'stock' },
    { title: 'Trạng thái', dataIndex: 'status', key: 'status', render: (status: string) => (
      <Tag color={status === 'In Stock' ? 'green' : 'orange'} className="font-bold border-none">{status}</Tag>
    )},
    { title: 'Hành động', key: 'action', render: () => (
      <Space size="middle">
        <Button icon={<EditOutlined />} type="text" />
        <Button icon={<DeleteOutlined />} type="text" danger />
      </Space>
    )},
  ];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <Title level={2} className="!mb-0 font-extrabold tracking-tight">Hệ thống Quản lý TMshop</Title>
          <Text className="text-gray-400">Chào mừng trở lại, Admin.</Text>
        </div>
        <Button type="primary" size="large" icon={<PlusOutlined />} className="!bg-black rounded-xl h-12 font-bold px-8">
          Thêm sản phẩm mới
        </Button>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={8}>
          <Card className="rounded-2xl border-none shadow-sm h-full flex items-center justify-center">
            <Statistic
              title={<span className="font-bold text-gray-400 uppercase text-[11px] tracking-widest">Tổng doanh thu</span>}
              value={1245000000}
              precision={0}
              valueStyle={{ color: '#1d1d1f', fontWeight: 800 }}
              prefix={<ShoppingOutlined />}
              suffix="₫"
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="rounded-2xl border-none shadow-sm h-full flex items-center justify-center">
            <Statistic
              title={<span className="font-bold text-gray-400 uppercase text-[11px] tracking-widest">Đơn hàng mới</span>}
              value={24}
              valueStyle={{ color: '#1677ff', fontWeight: 800 }}
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="rounded-2xl border-none shadow-sm h-full flex items-center justify-center">
            <Statistic
              title={<span className="font-bold text-gray-400 uppercase text-[11px] tracking-widest">Khách hàng</span>}
              value={1204}
              valueStyle={{ color: '#1d1d1f', fontWeight: 800 }}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card className="rounded-3xl border-none shadow-sm overflow-hidden p-4">
        <div className="mb-6 flex justify-between items-center px-4">
          <Title level={4} className="!mb-0 font-bold">Danh sách hàng hóa</Title>
          <Button type="link" className="font-bold">Xem báo cáo chi tiết</Button>
        </div>
        <Table dataSource={dataSource} columns={columns} pagination={false} className="custom-table" />
      </Card>
    </div>
  );
};

export default Management;
