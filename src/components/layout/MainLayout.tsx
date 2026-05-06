import React, { useState, useMemo } from 'react';
import { Layout, Menu, Input, Badge, Button, Dropdown, AutoComplete, Modal, Form, Drawer, List, Avatar, Space, Typography, Switch, Tooltip, Tabs, App } from 'antd';
import { ShoppingCartOutlined, AppleOutlined, SearchOutlined, UserOutlined, MenuOutlined, RightOutlined, DeleteOutlined, MoonOutlined, SunOutlined, LogoutOutlined, PhoneOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { motion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { MOCK_PRODUCTS } from '../../services/api';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { notification } = App.useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, user, login, register, logout } = useAppContext();

  const [searchValue, setSearchValue] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');

  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();

  const handleCheckout = () => {
    if (!user) {
      notification.warning({
        title: 'Thông báo',
        description: 'Vui lòng đăng nhập để thanh toán!',
        placement: 'topRight'
      });
      setIsLoginModalOpen(true);
      return;
    }
    
    if (cart.length === 0) {
      notification.info({
        title: 'Giỏ hàng trống',
        description: 'Vui lòng thêm sản phẩm vào giỏ hàng trước khi thanh toán.',
      });
      return;
    }

    setIsCartDrawerOpen(false);
    navigate('/checkout');
  };

  const handleLogout = () => {
    logout();
    notification.success({ 
      title: 'Đăng xuất',
      description: 'Bạn đã đăng xuất thành công!' 
    });
    navigate('/');
  };

  const handleLogin = (values: any) => {
    const result = login(values.email, values.password);
    if (result.success) {
      notification.success({ 
        title: 'Đăng nhập thành công',
        message: result.message, // Fallback for various antd versions
        description: result.message 
      });
      setIsLoginModalOpen(false);
      loginForm.resetFields();
    } else {
      notification.error({ 
        title: 'Lỗi đăng nhập',
        message: result.message,
        description: result.message 
      });
    }
  };

  const handleRegister = (values: any) => {
    const result = register({
      email: values.email,
      name: values.name,
      password: values.password,
    });
    if (result.success) {
      notification.success({ 
        title: 'Đăng ký thành công',
        message: result.message,
        description: result.message 
      });
      setAuthTab('login');
      registerForm.resetFields();
    } else {
      notification.error({ 
        title: 'Lỗi đăng ký',
        message: result.message,
        description: result.message 
      });
    }
  };

  const searchOptions = useMemo(() => {
    if (!searchValue) return [];
    return MOCK_PRODUCTS
      .filter(p => p.name.toLowerCase().includes(searchValue.toLowerCase()))
      .slice(0, 5)
      .map(p => ({
        value: p.id,
        label: (
          <div className="flex items-center gap-3 py-1">
            <img src={p.thumbnail} alt={p.name} className="w-10 h-10 object-contain" />
            <div>
              <div className="font-bold text-sm truncate max-w-[200px]">{p.name}</div>
              <div className="text-red-500 text-xs font-bold">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.price)}</div>
            </div>
          </div>
        ),
      }));
  }, [searchValue]);

  const onSearchSelect = (id: string) => {
    navigate(`/product/${id}`);
    setSearchValue('');
  };

  const navItems = [
    { key: '/', label: 'Trang chủ' },
    { key: '/iphone', label: 'iPhone' },
    { key: '/ipad', label: 'iPad' },
    { key: '/mac', label: 'Mac' },
    { key: '/watch', label: 'Watch' },
    { key: '/airpods', label: 'AirPods' },
    { key: '/phu-kien', label: 'Phụ kiện' },
    { key: '/news', label: 'Tin tức' },
    { key: '/promo', label: 'Khuyến mãi' },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const categoryMenu = {
    items: navItems.map(item => ({
      key: item.key,
      label: item.label,
      icon: <RightOutlined className="text-[10px]" />,
    })),
    onClick: handleMenuClick,
    className: "min-w-[200px] rounded-xl shadow-xl border border-gray-100",
  };

  return (
    <Layout className="min-h-screen bg-white transition-colors duration-300">
        <Header 
          className="!bg-[#515154] !h-auto pt-4 pb-2 px-4 md:px-12 sticky top-0 z-[100] shadow-md border-b border-white/10"
          style={{ lineHeight: 'normal' }}
        >
          <div className="max-w-[1600px] mx-auto space-y-4">
            {/* Top Row: Logo, Search, Actions */}
            <div className="flex items-center justify-between gap-6 lg:gap-12">
              {/* Logo & Reseller Branding */}
              <Link to="/" className="flex items-center gap-3 shrink-0 group">
                <div className="flex items-center gap-1.5 border-r border-white/30 pr-3">
                  <div className="text-white text-xl font-black tracking-tight italic uppercase">TMShop</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <AppleOutlined className="text-[26px] text-white" />
                  <div className="flex flex-col items-start leading-[1.1]">
                    <div className="text-white text-[10px] font-bold">Authorised</div>
                    <div className="text-white text-[10px] font-bold">Reseller</div>
                  </div>
                </div>
              </Link>

              {/* Centered Search Bar */}
              <div className="flex-1 max-w-2xl header-search">
                <AutoComplete
                  options={searchOptions}
                  onSelect={onSearchSelect}
                  style={{ width: '100%' }}
                  value={searchValue}
                  onChange={setSearchValue}
                >
                  <Input 
                    prefix={<SearchOutlined className="text-gray-400 text-lg mr-2" />} 
                    placeholder="Bạn tìm gì..." 
                    className="rounded-lg h-10 border-none transition-all px-4"
                  />
                </AutoComplete>
              </div>

              {/* Actions: Cart, Account, Flags */}
              <div className="flex items-center gap-6 text-white shrink-0">
                <Badge count={cart.reduce((sum, item) => sum + item.quantity, 0)} showZero color="#000" className="cursor-pointer">
                  <div onClick={() => setIsCartDrawerOpen(true)} className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
                    <ShoppingCartOutlined className="text-2xl" />
                    <span className="font-bold text-[13px] hidden lg:inline">Giỏ hàng</span>
                  </div>
                </Badge>

                <Dropdown 
                  menu={user ? { 
                    items: [
                      { key: 'logout', label: 'Đăng xuất', onClick: handleLogout, icon: <LogoutOutlined /> }
                    ] 
                  } : undefined}
                  trigger={['click']}
                  disabled={!user}
                >
                  <div 
                    onClick={() => user ? null : setIsLoginModalOpen(true)}
                    className="flex items-center gap-2 cursor-pointer group hover:opacity-80 transition-opacity"
                  >
                    <UserOutlined className="text-2xl" />
                    <span className="font-bold text-[13px] hidden lg:inline">{user ? user.name : 'Tài khoản'}</span>
                  </div>
                </Dropdown>


              </div>
            </div>

            {/* Bottom Row: Category & Nav Menu */}
            <div className="flex items-center gap-6">
              <Dropdown menu={categoryMenu} trigger={['click']} placement="bottomLeft">
                <Button 
                  className="category-btn flex items-center gap-2 h-10 px-4 font-bold text-[13px]"
                  icon={<MenuOutlined />}
                >
                  Dịch vụ
                </Button>
              </Dropdown>

              <div className="flex-1 overflow-x-auto no-scrollbar">
                <Menu
                  mode="horizontal"
                  selectedKeys={[location.pathname]}
                  items={navItems.map(item => ({ ...item, label: <span className="uppercase">{item.label}</span> }))}
                  onClick={handleMenuClick}
                  className="border-none !bg-transparent custom-main-menu flex-nowrap"
                />
              </div>
            </div>
          </div>
        </Header>


      <Content className="bg-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {children}
        </div>
      </Content>

      <Footer className="bg-white text-center py-10 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-4 text-left mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-black">TMShop VN</h3>
            <p className="text-gray-500 text-sm">Hệ thống bán lẻ thiết bị Apple chính hãng số 1 Việt Nam.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 text-black">Chính sách</h3>
            <ul className="text-gray-500 text-sm space-y-2 cursor-pointer">
              <li className="hover:text-blue-600 transition-colors">Bảo hành 12 tháng</li>
              <li className="hover:text-blue-600 transition-colors">Đổi trả 30 ngày</li>
              <li className="hover:text-blue-600 transition-colors">Vận chuyển miễn phí</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 text-black">Tổng đài</h3>
            <p className="text-black font-bold">0349.905.094</p>
            <p className="text-gray-500 text-sm">8:00 - 22:00 hàng ngày</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 text-black">Kết nối</h3>
            <div className="flex gap-4 text-xl">
              <AppleOutlined className="cursor-pointer hover:text-blue-600 transition-colors" />
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-8 text-gray-400 text-sm">
          © 2026 TMShop Global. Built for Excellence.
        </div>

        {/* Auth Modal */}
        <Modal
          open={isLoginModalOpen}
          footer={null}
          onCancel={() => {
            setIsLoginModalOpen(false);
            loginForm.resetFields();
            registerForm.resetFields();
          }}
          centered
          width={450}
          className="auth-modal"
          styles={{ body: { padding: '24px 32px 32px 32px' } }}
        >
          <div className="text-center mb-8">
            <AppleOutlined className="text-4xl mb-2" />
            <div className="text-2xl font-black tracking-tight">TMSHOP ACCOUNT</div>
          </div>

          <Tabs 
            activeKey={authTab} 
            onChange={(key) => setAuthTab(key as 'login' | 'register')}
            centered
            className="custom-tabs"
            items={[
              {
                key: 'login',
                label: <span className="font-bold px-4">ĐĂNG NHẬP</span>,
                children: (
                  <Form
                    form={loginForm}
                    layout="vertical"
                    onFinish={handleLogin}
                    className="mt-4"
                  >
                    <Form.Item 
                      name="email" 
                      label="Email" 
                      rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email!' }]}
                    >
                      <Input prefix={<MailOutlined className="text-gray-400 mr-2" />} placeholder="email@example.com" className="h-12 rounded-xl" />
                    </Form.Item>
                    <Form.Item 
                      name="password" 
                      label="Mật khẩu" 
                      rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}
                    >
                      <Input.Password prefix={<LockOutlined className="text-gray-400 mr-2" />} placeholder="••••••••" className="h-12 rounded-xl" />
                    </Form.Item>
                    <Form.Item className="mt-6 mb-0">
                      <Button type="primary" htmlType="submit" block className="h-14 rounded-xl !bg-black font-bold text-lg">
                        ĐĂNG NHẬP
                      </Button>
                    </Form.Item>
                  </Form>
                )
              },
              {
                key: 'register',
                label: <span className="font-bold px-4">ĐĂNG KÝ</span>,
                children: (
                  <Form
                    form={registerForm}
                    layout="vertical"
                    onFinish={handleRegister}
                    className="mt-4"
                  >
                    <Form.Item 
                      name="name" 
                      label="Họ và tên" 
                      rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
                    >
                      <Input prefix={<UserOutlined className="text-gray-400 mr-2" />} placeholder="Nguyễn Văn A" className="h-12 rounded-xl" />
                    </Form.Item>
                    <Form.Item 
                      name="email" 
                      label="Email" 
                      rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email!' }]}
                    >
                      <Input prefix={<MailOutlined className="text-gray-400 mr-2" />} placeholder="email@example.com" className="h-12 rounded-xl" />
                    </Form.Item>
                    <Form.Item 
                      name="password" 
                      label="Mật khẩu" 
                      rules={[{ required: true, min: 6, message: 'Mật khẩu phải ít nhất 6 ký tự!' }]}
                    >
                      <Input.Password prefix={<LockOutlined className="text-gray-400 mr-2" />} placeholder="••••••••" className="h-12 rounded-xl" />
                    </Form.Item>
                    <Form.Item className="mt-6 mb-0">
                      <Button type="primary" htmlType="submit" block className="h-14 rounded-xl !bg-black font-bold text-lg">
                        TẠO TÀI KHOẢN
                      </Button>
                    </Form.Item>
                  </Form>
                )
              }
            ]}
          />
        </Modal>

        {/* Cart Drawer */}
        <Drawer
          title={<div className="font-black text-xl">GIỎ HÀNG CỦA BẠN ({cart.length})</div>}
          placement="right"
          onClose={() => setIsCartDrawerOpen(false)}
          open={isCartDrawerOpen}
          size="large"
          footer={
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center text-lg">
                <span className="font-medium">Tổng tiền:</span>
                <span className="font-black text-2xl text-red-500">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0))}
                </span>
              </div>
              <Button 
                type="primary" 
                block 
                className="!bg-black h-14 rounded-2xl font-bold text-lg"
                onClick={handleCheckout}
              >
                TIẾN HÀNH THANH TOÁN
              </Button>
            </div>
          }
        >
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
              <ShoppingCartOutlined className="text-6xl" />
              <p className="font-bold uppercase tracking-widest text-xs">Giỏ hàng trống</p>
              <Button type="primary" onClick={() => setIsCartDrawerOpen(false)} className="rounded-full">Tiếp tục mua sắm</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4 bg-gray-50 rounded-2xl p-4 transition-colors relative group">
                  <div className="bg-white p-1 rounded-xl shrink-0">
                    <img src={item.thumbnail} alt={item.name} className="w-16 h-16 object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm truncate pr-8">{item.name}</div>
                    <div className="text-red-500 font-bold mt-1">
                      {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                    </div>
                    <div className="mt-2">
                      <Space size="middle">
                        <Button size="small" className="rounded-lg h-8 w-8 flex items-center justify-center" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                        <span className="font-black text-sm">{item.quantity}</span>
                        <Button size="small" className="rounded-lg h-8 w-8 flex items-center justify-center" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                      </Space>
                    </div>
                  </div>
                  <Button 
                    type="text" 
                    danger 
                    icon={<DeleteOutlined />} 
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeFromCart(item.id)} 
                  />
                </div>
              ))}
            </div>
          )}
        </Drawer>
      </Footer>
    </Layout>
  );
};

export default MainLayout;
