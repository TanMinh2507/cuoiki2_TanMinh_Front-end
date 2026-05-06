import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Typography, Button, Tag, Space, Divider, Row, Col, InputNumber, Breadcrumb, Spin, Badge } from 'antd';
import { AppleOutlined, ShoppingCartOutlined, CreditCardOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { getProducts } from '../services/api';
import { IPhone } from '../types';
import { useAppContext } from '../context/AppContext';

const { Title, Text, Paragraph } = Typography;

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useAppContext();
  const [product, setProduct] = useState<IPhone | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedStorage, setSelectedStorage] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const products = await getProducts();
        const found = products.find(p => p.id === id);
        if (found) {
          setProduct(found);
          setSelectedColor(found.colors[0]);
          setSelectedStorage(found.config.storage[0]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="flex justify-center items-center h-96"><Spin size="large" /></div>;
  if (!product) return <div className="text-center py-20">Không tìm thấy sản phẩm.</div>;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20 px-4" id="product-detail-container">
      <Breadcrumb items={[
        { title: <a onClick={() => navigate('/')}>Trang chủ</a> },
        { title: <a onClick={() => navigate(`/${product.category.toLowerCase()}`)}>{product.category}</a> },
        { title: <span>{product.name}</span> }
      ]} />

      <Row gutter={[48, 48]}>
        <Col xs={24} md={12}>
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-24 transition-colors" id="product-image-container">
            <img src={product.thumbnail} alt={product.name} className="w-full h-auto object-contain aspect-square" />
          </div>
        </Col>

        <Col xs={24} md={12} className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-[11px]">
              <AppleOutlined /> {product.category}
            </div>
            <Title level={2} className="!mt-0 !mb-0 font-extrabold tracking-tight" id="product-name">{product.name}</Title>
            <div className="flex items-center gap-4">
              <Text className="text-3xl font-extrabold text-[#d70018]">{formatPrice(product.price)}</Text>
              {product.originalPrice && (
                <Text delete className="text-gray-400 text-lg">{formatPrice(product.originalPrice)}</Text>
              )}
            </div>
          </div>

          <Divider className="my-0" />

          <div className="space-y-4">
            <div>
              <Text className="font-bold text-[13px] uppercase tracking-wide block mb-3">Chọn màu sắc</Text>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <Button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-xl px-6 h-11 font-medium transition-all ${selectedColor === color ? 'border-blue-600 bg-blue-50 text-blue-600' : 'hover:border-blue-600'}`}
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>

            {product.config.storage[0] !== 'N/A' && (
              <div>
                <Text className="font-bold text-[13px] uppercase tracking-wide block mb-3">Chọn dung lượng</Text>
                <div className="flex gap-3">
                  {product.config.storage.map(size => (
                    <Button 
                      key={size}
                      onClick={() => setSelectedStorage(size)}
                      className={`rounded-xl px-6 h-11 font-bold transition-all ${selectedStorage === size ? 'border-blue-600 bg-blue-50 text-blue-600' : 'hover:border-blue-600'}`}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#f5f5f7] rounded-2xl p-6 space-y-4 border border-gray-100 transition-colors">
            <h4 className="font-bold mb-2">Thông số kỹ thuật</h4>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
              <div className="flex justify-between border-b pb-2"><Text className="text-gray-400">Màn hình</Text><Text className="font-medium">{product.config.screen}</Text></div>
              <div className="flex justify-between border-b pb-2"><Text className="text-gray-400">Chip</Text><Text className="font-medium">{product.config.chip}</Text></div>
              <div className="flex justify-between border-b pb-2"><Text className="text-gray-400">RAM</Text><Text className="font-medium">{product.config.ram}</Text></div>
              <div className="flex justify-between border-b pb-2"><Text className="text-gray-400">Tình trạng</Text><Tag color={product.isStock ? 'green' : 'red'} className="m-0 uppercase font-bold">{product.isStock ? 'Còn hàng' : 'Hết hàng'}</Tag></div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button 
              type="primary" 
              icon={<ShoppingCartOutlined />} 
              size="large" 
              className="flex-1 !bg-black hover:!bg-gray-800 border-none h-14 rounded-2xl font-bold text-lg"
              id="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              Thêm vào giỏ hàng
            </Button>
            <Button 
              size="large" 
              icon={<CreditCardOutlined />}
              className="flex-1 h-14 rounded-2xl font-bold text-lg border-2 hover:border-blue-600 hover:text-blue-600 transition-all"
              id="buy-now-btn"
            >
              Mua ngay
            </Button>
          </div>

          <div className="pt-6 space-y-4">
            <div className="flex gap-4 p-4 border border-gray-100 rounded-2xl hover:border-blue-200 transition-all cursor-default">
              <CheckCircleOutlined className="text-2xl text-green-500" />
              <div>
                <div className="font-bold text-sm">Miễn phí giao hàng</div>
                <Text className="text-gray-400 text-xs">Giao hàng nhanh toàn quốc</Text>
              </div>
            </div>
            <div className="flex gap-4 p-4 border border-gray-100 rounded-2xl hover:border-blue-200 transition-all cursor-default">
              <AppleOutlined className="text-2xl text-black" />
              <div>
                <div className="font-bold text-sm">Bảo hành Apple VIP</div>
                <Text className="text-gray-400 text-xs">Cam kết 100% linh kiện chính hãng</Text>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      <div className="bg-white rounded-3xl p-10 mt-12 border border-gray-100 shadow-sm transition-colors">
        <Title level={3} className="!mb-6 font-extrabold">Mô tả sản phẩm</Title>
        <Paragraph className="text-gray-600 text-base leading-relaxed">
          {product.description} TMshop hân hạnh mang tới cho bạn sản phẩm công nghệ tuyệt vời nhất.
          Sản phẩm được bảo hành chính hãng và hỗ trợ trả góp 0%.
          Thiết kế tinh tế, hiệu năng vượt trội, đây chắc chắn là sự lựa chọn hoàn hảo cho trải nghiệm của bạn.
        </Paragraph>
      </div>
    </div>
  );
};

export default ProductDetail;
