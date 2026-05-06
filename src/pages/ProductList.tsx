import React, { useEffect, useState, useMemo } from 'react';
import { Card, Row, Col, Typography, Button, Tag, Space, Spin, Segmented, Empty, message } from 'antd';
import { ShoppingCartOutlined, FireOutlined, ArrowRightOutlined, AppleOutlined, CheckCircleOutlined, MedicineBoxOutlined, CarOutlined, PercentageOutlined, SyncOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { IPhone } from '../types';
import { getProducts } from '../services/api';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Carousel } from 'antd';

const { Title, Text } = Typography;

const ProductList: React.FC = () => {
  const { addToCart } = useAppContext();
  const [products, setProducts] = useState<IPhone[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('iPhone');
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null);
  const { category } = useParams<{ category?: string }>();
  const navigate = useNavigate();

  const isHome = !category || category === 'home';
  const isIPhone = category === 'iphone';

  const banners = useMemo(() => {
    if (isIPhone) {
      return [
        {
          url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1600',
          title: 'iPhone 17 Pro Max',
          subtitle: 'Sắc nét vượt tầm. Hiệu năng bứt phá.'
        },
        {
          url: 'https://images.unsplash.com/photo-1696446702081-49fa2642530d?q=80&w=1600',
          title: 'iPhone 17 Pro',
          subtitle: 'Tinh tế từng chi tiết. Mạnh mẽ từng tác vụ.'
        },
        {
          url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1600',
          title: 'iPhone 17',
          subtitle: 'Nhỏ gọn vừa tay. Mạnh mẽ cả ngày.'
        },
        {
          url: 'https://images.unsplash.com/photo-1726065565381-e28d543e42f9?q=80&w=1600',
          title: 'iPhone 16 Plus',
          subtitle: 'Hiển thị rõ nét. Lướt chạm êm tay.'
        }
      ];
    }
    return [
      {
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600',
        title: 'MacBook Neo',
        subtitle: 'Mac tuyệt vời. Giá bất ngờ.'
      },
      {
        url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1600',
        title: 'iPad Air M4',
        subtitle: 'Vuuuuuut. Nay siêu mạnh mẽ với M4'
      },
      {
        url: 'https://images.unsplash.com/photo-1611186871348-b1ec696e52c9?q=80&w=1600',
        title: 'MacBook Air M5',
        subtitle: 'Sức mạnh cất cánh. Siêu mạnh mẽ với M5'
      },
      {
        url: 'https://images.unsplash.com/photo-1525971977907-20d0c47e7ef0?q=80&w=1600',
        title: 'MacBook Pro',
        subtitle: 'Tốc độ trong bộ gen.'
      },
      {
        url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1600',
        title: 'iPhone 17 Pro Max',
        subtitle: 'Sắc nét vượt tầm. Hiệu năng bứt phá.'
      },
      {
        url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1600',
        title: 'iPhone 17',
        subtitle: 'Nhỏ gọn vừa tay. Mạnh mẽ cả ngày.'
      },
      {
        url: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=1600',
        title: 'iPhone Air',
        subtitle: 'Tinh gọn đỉnh cao. Mượt mà khác biệt.'
      },
      {
        url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1600',
        title: 'Watch Series 11',
        subtitle: 'Chuẩn xác từng nhịp. Đồng hành mỗi ngày.'
      },
      {
        url: 'https://images.unsplash.com/photo-1588156979435-379b9d802b1a?q=80&w=1600',
        title: 'AirPods',
        subtitle: 'Chống ồn tinh gọn. Trải nghiệm trọn vẹn.'
      }
    ];
  }, [isIPhone]);

  const hotProducts = useMemo(() => {
    return products.filter(p => p.category === 'iPhone').slice(0, 4);
  }, [products]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    if (!category || category === 'home') {
      return products.filter(p => p.category === activeTab);
    }
    // Handle category mapping if needed (e.g., /mac -> Mac)
    const catMap: Record<string, string> = {
      'iphone': 'iPhone',
      'ipad': 'iPad',
      'mac': 'Mac',
      'watch': 'Watch',
      'airpods': 'AirPods',
      'phu-kien': 'Phụ kiện'
    };
    const targetCat = catMap[category.toLowerCase()] || category;
    let result = products.filter(p => p.category.toLowerCase() === targetCat.toLowerCase());

    if (isIPhone && selectedSeries) {
      const keyword = selectedSeries.replace(' series', '');
      result = result.filter(p => p.name.includes(keyword));
    }
    return result;
  }, [products, category, activeTab, isIPhone, selectedSeries]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const categories = [
    { name: 'iPhone', icon: 'https://cdn-icons-png.flaticon.com/512/644/644458.png', path: '/iphone' },
    { name: 'iPad', icon: 'https://cdn-icons-png.flaticon.com/512/0/532.png', path: '/ipad' },
    { name: 'Mac', icon: 'https://cdn-icons-png.flaticon.com/512/2/2235.png', path: '/mac' },
    { name: 'Watch', icon: 'https://cdn-icons-png.flaticon.com/512/1004/1004457.png', path: '/watch' },
    { name: 'AirPods', icon: 'https://cdn-icons-png.flaticon.com/512/2275/2275383.png', path: '/airpods' },
    { name: 'Phụ kiện', icon: 'https://cdn-icons-png.flaticon.com/512/3659/3659899.png', path: '/phu-kien' },
  ];

  const iphoneSeries = [
    'iPhone 17 series',
    'iPhone 16 series',
    'iPhone 15 series',
    'iPhone 14 series'
  ];

  const trustItems = [
    { icon: <CheckCircleOutlined className="text-blue-500" />, title: 'Sản phẩm chính hãng', desc: 'Cam kết 100% chính hãng Apple' },
    { icon: <MedicineBoxOutlined className="text-blue-500" />, title: 'Bảo hành chính hãng', desc: 'Bảo hành 12 tháng tại Apple' },
    { icon: <CarOutlined className="text-blue-500" />, title: 'Giao hàng nhanh', desc: 'Giao hàng toàn quốc' },
    { icon: <PercentageOutlined className="text-blue-500" />, title: 'Trả góp 0%', desc: 'Hỗ trợ trả góp lãi suất 0%' },
    { icon: <SyncOutlined className="text-blue-500" />, title: 'Đổi trả dễ dàng', desc: 'Đổi trả trong 7 ngày' },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Spin size="large" />
      </div>
    );
  }

  const SampleNextArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} !flex items-center justify-center !w-12 !h-12 !bg-black/10 hover:!bg-black/30 rounded-full !z-10 !right-4 transition-all`}
        style={{ ...style, display: "flex" }}
        onClick={onClick}
      >
        <RightOutlined className="text-white text-xl" />
      </div>
    );
  }

  const SamplePrevArrow = (props: any) => {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className} !flex items-center justify-center !w-12 !h-12 !bg-black/10 hover:!bg-black/30 rounded-full !z-10 !left-4 transition-all`}
        style={{ ...style, display: "flex" }}
        onClick={onClick}
      >
        <LeftOutlined className="text-white text-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      {(isHome || isIPhone) && (
        <>
          {/* Hero Carousel Section */}
          <section className="relative -mx-4 md:-mx-12 overflow-hidden" id="hero-carousel-section">
            <Carousel 
              autoplay 
              effect="fade" 
              arrows 
              nextArrow={<SampleNextArrow />}
              prevArrow={<SamplePrevArrow />}
              className="banner-carousel"
            >
              {banners.map((banner, idx) => (
                <div key={idx} className="relative group cursor-pointer">
                  <div className="relative aspect-[21/9] md:aspect-[3/1] w-full overflow-hidden">
                    <img 
                      src={typeof banner === 'string' ? banner : banner.url} 
                      alt={typeof banner === 'string' ? `Banner ${idx + 1}` : banner.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {typeof banner !== 'string' && (
                      <div className="absolute inset-0 bg-black/10 flex flex-col justify-center px-10 md:px-24">
                        <div className="max-w-xl space-y-2 md:space-y-4">
                          <Title level={2} className="!text-white !m-0 !text-3xl md:!text-5xl font-bold tracking-tight drop-shadow-lg">
                            {banner.title}
                          </Title>
                          <Text className="text-white text-lg md:text-2xl font-medium drop-shadow-md block">
                            {banner.subtitle}
                          </Text>
                          <Button 
                            type="primary" 
                            size="large" 
                            className="!bg-white !text-black border-none rounded-full px-8 h-10 md:h-12 font-bold shadow-lg hover:!scale-105 transition-transform"
                          >
                            Mua ngay
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </Carousel>
          </section>
          
          {/* Sản phẩm HOT Section - Only for iPhone Category */}
          {isIPhone && (
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0071e3] rounded-[40px] p-8 md:p-12 overflow-hidden shadow-2xl relative mx-4 mb-12"
              id="hot-products-section"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-b from-[#4facfe] to-[#0071e3] backdrop-blur-md px-12 py-4 rounded-b-[35px] border-x border-b border-white/30 flex items-center gap-3 shadow-xl">
                <FireOutlined className="text-orange-400 text-3xl animate-bounce" />
                <h2 className="text-white text-2xl font-black uppercase tracking-[0.2em] m-0 leading-tight drop-shadow-md">Sản phẩm HOT</h2>
              </div>

              <div className="mt-16">
                <Row gutter={[24, 24]}>
                  {hotProducts.map((product) => (
                    <Col xs={24} sm={12} lg={6} key={product.id}>
                      <motion.div whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300 }}>
                        <Card 
                          className="rounded-[32px] border-none overflow-hidden h-full group"
                          cover={
                            <div className="relative p-6 bg-white aspect-square flex items-center justify-center cursor-pointer overflow-hidden" onClick={() => navigate(`/product/${product.id}`)}>
                              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                                <Tag color="#ff3b30" className="m-0 rounded-full font-bold border-none px-3 py-0.5 shadow-sm">Giảm 4%</Tag>
                                <Tag color="#34c759" className="m-0 rounded-full font-bold border-none px-3 py-0.5 flex items-center gap-1 shadow-sm">
                                  <SyncOutlined spin className="text-[10px]" /> Mới
                                </Tag>
                              </div>
                              <img 
                                src={product.thumbnail} 
                                alt={product.name} 
                                className="w-full h-full object-contain transition-transform group-hover:scale-110 duration-500"
                              />
                            </div>
                          }
                        >
                          <div className="space-y-3">
                            <Title level={5} className="!m-0 line-clamp-1 group-hover:text-blue-600 transition-colors cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                              {product.name}
                            </Title>
                            <div className="flex flex-col">
                              <Text className="text-blue-600 text-lg font-black leading-none">{product.price.toLocaleString('vi-VN')}đ</Text>
                              {product.originalPrice && (
                                <Text delete className="text-gray-400 text-xs mt-1">{product.originalPrice.toLocaleString('vi-VN')}đ</Text>
                              )}
                            </div>
                            <Button 
                              type="primary" 
                              block 
                              className="!bg-black hover:!bg-gray-800 border-none rounded-xl font-bold h-10 mt-2"
                              onClick={() => {
                                addToCart(product);
                                message.success(`Đã thêm ${product.name} vào giỏ hàng`);
                              }}
                            >
                              Thêm vào giỏ
                            </Button>
                          </div>
                        </Card>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </div>
            </motion.section>
          )}

          {/* iPhone Series Sub-Nav */}
          {isIPhone && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar py-6 px-4">
              <button 
                onClick={() => setSelectedSeries(null)}
                className={`px-5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all shadow-sm border ${!selectedSeries ? 'bg-black text-white border-black' : 'bg-white text-black border-gray-100 hover:border-gray-200'}`}
              >
                Tất cả
              </button>
              {iphoneSeries.map((series) => (
                <button 
                  key={series}
                  onClick={() => setSelectedSeries(series)}
                  className={`px-5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-all shadow-sm border ${selectedSeries === series ? 'bg-black text-white border-black' : 'bg-white text-black border-gray-100 hover:border-gray-200'}`}
                >
                  {series}
                </button>
              ))}
            </div>
          )}

          {/* Category Icons */}
          {isHome && (
            <section className="flex justify-between gap-6 overflow-x-auto no-scrollbar py-12 px-4 max-w-7xl mx-auto" id="category-icons-section">
              {categories.map((cat, idx) => (
                <div key={idx} onClick={() => navigate(cat.path)} className="flex flex-col items-center gap-3 min-w-[80px] group cursor-pointer text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-50 border border-transparent flex items-center justify-center p-4 group-hover:bg-white group-hover:border-gray-200 group-hover:shadow-md transition-all duration-300">
                    <img src={cat.icon} alt={cat.name} className="w-full h-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                  <span className="text-[12px] font-bold text-gray-400 group-hover:text-black transition-colors">{cat.name}</span>
                </div>
              ))}
            </section>
          )}
        </>
      )}

      {/* Trust Bar */}
      {isHome && (
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mt-10 transition-colors mx-4" id="trust-bar">
          <div className="flex justify-center items-center gap-x-12 gap-y-6 flex-wrap">
            {trustItems.map((item, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center gap-3 px-6 border-r last:border-none border-gray-100 font-sans last:pr-0">
                <div className="text-2xl flex items-center mb-1 md:mb-0">{item.icon}</div>
                <div className="text-center md:text-left">
                  <div className="text-[11px] font-bold text-[#1d1d1f] uppercase tracking-wider mb-1.5">{item.title}</div>
                  <div className="text-[10px] text-gray-400 font-medium leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Product List Section */}
      <section className="space-y-8 pt-4" id="product-list-section">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-2">
          <div className="flex items-center gap-8">
            <h2 className="text-xl font-bold text-[#1d1d1f] flex items-center gap-3">
              <FireOutlined className="text-red-500" />
              {!category || category === 'home' ? 'Sản phẩm nổi bật' : (category[0].toUpperCase() + category.slice(1))}
            </h2>
            {(!category || category === 'home') && (
              <div className="hidden lg:flex gap-8">
                {['iPhone', 'iPad', 'Mac', 'Watch', 'AirPods', 'Phụ kiện'].map(tab => (
                  <span 
                    key={tab} 
                    onClick={() => setActiveTab(tab)}
                    className={`text-[14px] font-bold cursor-pointer transition-all pb-3 relative ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400 hover:text-black'}`}
                  >
                    {tab}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {isHome && (
            <nav className="flex items-center gap-4 bg-gray-50/50 p-1 rounded-full border border-gray-100">
              <span className="text-[11px] font-black text-gray-400 pl-4 uppercase tracking-[0.15em]">Khám phá ngay</span>
              <div 
                onClick={() => navigate(category ? `/${category}` : `/${activeTab.toLowerCase()}`)}
                className="flex items-center gap-2 cursor-pointer group bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <span className="font-bold text-[11px] uppercase tracking-wider">Xem tất cả {activeTab}</span>
                <ArrowRightOutlined className="text-[10px] group-hover:translate-x-1 transition-transform" />
              </div>
            </nav>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <Row gutter={[16, 16]}>
            {filteredProducts.map((product, index) => (
              <Col xs={12} md={8} lg={6} xl={4.8} key={product.id}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative"
                >
                  <Card
                    hoverable
                    className="rounded-2xl border border-gray-50 bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all overflow-hidden h-full text-center"
                    styles={{ body: { padding: '16px' } }}
                    cover={
                      <div onClick={() => navigate(`/product/${product.id}`)} className="p-6 aspect-square flex items-center justify-center relative bg-[#fbfbfb] cursor-pointer">
                        <img alt={product.name} src={product.thumbnail} className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                        {index === 0 && <Tag color="blue" className="absolute top-3 left-3 rounded-md px-2 font-bold border-none m-0 uppercase text-[9px] shadow-sm">Mới</Tag>}
                        {product.originalPrice && product.originalPrice > product.price && (
                          <Tag color="red" className="absolute top-3 left-3 rounded-md px-2 font-bold border-none m-0 uppercase text-[9px] shadow-sm">
                            Giảm {Math.round((1 - product.price / product.originalPrice) * 100)}%
                          </Tag>
                        )}
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button 
                            type="primary" 
                            shape="round" 
                            icon={<ShoppingCartOutlined />} 
                            className="!bg-black font-bold h-10 border-none shadow-xl scale-90 group-hover:scale-100 transition-transform"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product);
                            }}
                          >
                            + Giỏ hàng
                          </Button>
                        </div>
                      </div>
                    }
                  >
                    <div className="space-y-2">
                      <h4 onClick={() => navigate(`/product/${product.id}`)} className="font-bold text-[13px] line-clamp-2 h-10 text-[#1d1d1f] hover:text-blue-600 transition-colors uppercase mb-0 cursor-pointer">{product.name}</h4>
                      <div>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <div className="text-gray-400 text-[10px] line-through mb-0">{formatPrice(product.originalPrice)}</div>
                        )}
                        <div className="text-[#d70018] font-bold text-[15px]">Từ {formatPrice(product.price)}</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        ) : (
          <Empty description="Đang cập nhật sản phẩm..." className="py-20" />
        )}
      </section>
      {/* Newsfeed Section */}
      {isHome && (
        <section className="mt-20 px-4" id="newsfeed-section">
          <div className="flex flex-col items-center mb-10">
            <h2 className="text-3xl font-black text-[#1d1d1f] tracking-tight uppercase">Newsfeed</h2>
            <div className="w-16 h-1.5 bg-black mt-2 rounded-full"></div>
          </div>

          <Row gutter={[24, 24]} className="max-w-7xl mx-auto">
            {[
              {
                id: 'iphone-2026',
                title: 'Top các dòng điện thoại iPhone đáng mua nhất năm 2026',
                date: '06/05/2026',
                img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800',
                path: '/news/iphone-2026'
              },
              {
                id: 'ipad-sinh-vien',
                title: 'Top các dòng iPad tốt nhất cho sinh viên năm 2026',
                date: '02/05/2026',
                img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800',
                path: '/news/ipad-sinh-vien'
              },
              {
                id: 'khuyen-mai-thang-5',
                title: 'CHƯƠNG TRÌNH KHUYẾN MÃI THÁNG 5 - ĐÓN HÈ CỰC CHẤT, TMSHOP LO TẤT!',
                date: '01/05/2026',
                img: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=800',
                path: '/news/khuyen-mai-thang-5'
              }
            ].map((news, idx) => (
              <Col xs={24} md={8} key={idx}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-50 h-full flex flex-col group cursor-pointer"
                  onClick={() => navigate(news.path)}
                >
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img 
                      src={news.img} 
                      alt={news.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-[15px] font-black text-[#1d1d1f] leading-snug group-hover:text-blue-600 transition-colors uppercase mb-4 line-clamp-3">
                      {news.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-gray-400 text-[12px] font-medium">{news.date}</span>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>

          <div className="flex justify-center mt-12">
            <Button 
              size="large" 
              className="!rounded-xl border-blue-600 !text-blue-600 font-bold px-10 h-12 flex items-center gap-2 hover:!bg-blue-50 transition-all"
              onClick={() => navigate('/news')}
            >
              Xem tất cả Tin Tức <RightOutlined />
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductList;
