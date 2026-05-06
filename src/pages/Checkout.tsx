import React from 'react';
import { Card, Steps, Form, Input, Button, Radio, Space, Typography, Divider, Row, Col, Result } from 'antd';
import { CreditCardOutlined, CarOutlined, CheckCircleOutlined, UserOutlined } from '@ant-design/icons';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

const { Title, Text } = Typography;

const Checkout: React.FC = () => {
  const { cart, clearCart, user } = useAppContext();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isFinished, setIsFinished] = React.useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 10000000 ? 0 : 50000;
  const total = subtotal + shipping;

  const onFinish = () => {
    setIsFinished(true);
    clearCart();
  };

  if (isFinished) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 py-20 transition-colors duration-500">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-xl w-full"
        >
          <Card className="rounded-[40px] shadow-2xl border-none p-6 md:p-12 text-center">
            <Result
              status="success"
              title={<span className="text-2xl md:text-3xl font-black tracking-tight uppercase">Đặt hàng thành công!</span>}
              subTitle={
                <div className="space-y-4 mt-2">
                  <Text className="text-gray-500 text-lg block leading-relaxed">
                    Cảm ơn <span className="font-bold text-black">{user?.name || 'bạn'}</span> đã tin tưởng TMShop. 
                    Mã đơn hàng của bạn là <span className="text-blue-600 font-mono font-bold">#TMS{Math.floor(Math.random() * 100000)}</span>.
                  </Text>
                  <Text className="text-gray-400 text-sm italic block">
                    Chúng tôi sẽ liên hệ với bạn qua số điện thoại để xác nhận đơn hàng trong giây lát.
                  </Text>
                </div>
              }
              extra={[
                <Button 
                  type="primary" 
                  key="home" 
                  onClick={() => navigate('/')} 
                  className="h-14 px-12 rounded-2xl !bg-black text-lg font-bold hover:!bg-gray-800 border-none transition-all"
                >
                  TIẾP TỤC MUA SẮM
                </Button>,
              ]}
            />
          </Card>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <Title level={2}>Giỏ hàng của bạn đang trống</Title>
        <Button type="primary" onClick={() => navigate('/')} className="h-12 px-8 rounded-xl !bg-black mt-4">
          QUAY LẠI CỬA HÀNG
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Title level={2} className="!font-black text-center mb-10 uppercase tracking-tight">Thanh toán đơn hàng</Title>
        
        <Row gutter={40}>
          <Col xs={24} lg={15}>
            <Card className="rounded-3xl shadow-sm border-gray-100 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <UserOutlined className="text-xl" />
                <Title level={4} className="!m-0">Thông tin giao hàng</Title>
              </div>
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{ name: user?.name, email: user?.email }}
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item name="name" label="Họ và tên" rules={[{ required: true }]}>
                      <Input className="h-11 rounded-xl" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true }]}>
                      <Input className="h-11 rounded-xl" />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                  <Input className="h-11 rounded-xl" />
                </Form.Item>
                <Form.Item name="address" label="Địa chỉ nhận hàng" rules={[{ required: true }]}>
                  <Input.TextArea rows={3} className="rounded-xl" />
                </Form.Item>

                <Divider className="my-8" />

                <div className="flex items-center gap-3 mb-6">
                  <CreditCardOutlined className="text-xl" />
                  <Title level={4} className="!m-0">Phương thức thanh toán</Title>
                </div>
                <Form.Item name="payment" initialValue="cod">
                  <Radio.Group className="w-full">
                    <Space direction="vertical" className="w-full">
                      <Card 
                        className="rounded-2xl border-gray-100 hover:border-black transition-colors cursor-pointer"
                        size="small"
                      >
                        <Radio value="cod" className="w-full font-bold">Thanh toán khi nhận hàng (COD)</Radio>
                        <div className="text-xs text-gray-400 mt-1 ml-6 font-medium">Bạn sẽ thanh toán bằng tiền mặt khi shipper giao hàng tới.</div>
                      </Card>
                      <Card 
                        className="rounded-2xl border-gray-100 hover:border-black transition-colors cursor-pointer"
                        size="small"
                      >
                        <Radio value="banking" className="w-full font-bold">Chuyển khoản ngân hàng</Radio>
                        <div className="text-xs text-gray-400 mt-1 ml-6 font-medium">Chúng tôi sẽ gửi thông tin tài khoản qua email sau khi bạn đặt hàng.</div>
                      </Card>
                    </Space>
                  </Radio.Group>
                </Form.Item>

                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  className="h-14 rounded-2xl !bg-black font-bold text-lg mt-8"
                >
                  HOÀN TẤT ĐẶT HÀNG
                </Button>
              </Form>
            </Card>
          </Col>

          <Col xs={24} lg={9}>
            <Card className="rounded-3xl shadow-sm border-gray-100 sticky top-32">
              <Title level={4} className="mb-6">Tóm tắt đơn hàng</Title>
              <div className="space-y-4 max-h-[400px] overflow-auto mb-6 pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.thumbnail} alt={item.name} className="w-16 h-16 object-contain bg-gray-50 rounded-xl" />
                    <div className="flex-1">
                      <div className="font-bold text-sm leading-tight line-clamp-2">{item.name}</div>
                      <div className="text-xs text-gray-400 font-medium">Số lượng: {item.quantity}</div>
                      <div className="font-bold text-sm mt-1">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Divider className="my-4" />
              
              <div className="space-y-3">
                <div className="flex justify-between text-gray-500">
                  <Text>Tạm tính</Text>
                  <Text className="font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(subtotal)}</Text>
                </div>
                <div className="flex justify-between text-gray-500">
                  <Text>Phí vận chuyển</Text>
                  <Text className="font-medium">{shipping === 0 ? 'Miễn phí' : new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(shipping)}</Text>
                </div>
                <Divider className="my-2" />
                <div className="flex justify-between items-center">
                  <Title level={4} className="!m-0">Tổng cộng</Title>
                  <Title level={3} className="!m-0 text-black !font-black">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}
                  </Title>
                </div>
              </div>

              <div className="mt-8 bg-gray-50 p-4 rounded-2xl border border-dashed border-gray-200">
                <div className="flex gap-3 text-xs text-gray-500 italic">
                  <CarOutlined className="text-lg shrink-0" />
                  <div>Miễn phí vận chuyển cho đơn hàng từ 10.000.000đ. Đảm bảo chính hãng 100%.</div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </motion.div>
    </div>
  );
};

export default Checkout;
