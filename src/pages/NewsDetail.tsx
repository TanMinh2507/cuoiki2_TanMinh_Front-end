import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Typography, Breadcrumb, Divider, Button } from 'antd';
import { LeftOutlined, UserOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import { motion } from 'motion/react';

const { Title, Paragraph } = Typography;

const newsData: Record<string, any> = {
  'iphone-2026': {
    title: 'Top các dòng điện thoại iPhone đáng mua nhất năm 2026',
    date: '06/05/2026',
    img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1600',
    content: (
      <>
        <Paragraph className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-black pl-4 mb-8">
          Năm 2026 đánh dấu bước tiến công nghệ vượt bậc của Apple với các dòng iPhone thế hệ mới. 
          Nếu bạn đang tìm kiếm chiếc iPhone hoàn hảo, dưới đây là danh sách những ứng cử viên sáng giá nhất.
        </Paragraph>
        
        <Title level={3}>1. iPhone 17 Pro Max - Đỉnh cao công nghệ</Title>
        <Paragraph className="text-lg leading-relaxed mb-6">
          Với chip A19 Pro siêu mạnh mẽ và hệ thống camera 4 ống kính mới, iPhone 17 Pro Max không chỉ là điện thoại, 
          mà là một cỗ máy sáng tạo chuyên nghiệp trong túi của bạn. Màn hình Ultra Retina XDR với độ sáng lên tới 3500 nits 
          giúp hiển thị rõ nét ngay cả dưới nắng gắt.
        </Paragraph>

        <Title level={3}>2. iPhone 17 Pro - Sự cân bằng hoàn hảo</Title>
        <Paragraph className="text-lg leading-relaxed mb-6">
          Sở hữu gần như toàn bộ sức mạnh của bản Max nhưng trong một kích thước gọn gàng hơn. Năm nay, iPhone 17 Pro 
          cũng được trang bị vỏ Titan thế hệ 5 siêu nhẹ và bền bỉ hơn, mang lại cảm giác cầm nắm tuyệt vời.
        </Paragraph>

        <Title level={3}>3. iPhone 16 Plus - Sự lựa chọn cho giải trí</Title>
        <Paragraph className="text-lg leading-relaxed mb-6">
          Dành cho những ai yêu thích màn hình lớn và thời lượng pin "khủng" nhưng muốn tiết kiệm chi phí. 
          iPhone 16 Plus vẫn là một lựa chọn cực kỳ đáng giá trong năm 2026 với hiệu năng ổn định và thiết kế trẻ trung.
        </Paragraph>

        <Paragraph className="text-lg font-bold mt-10">
          Đến ngay TMShop để trải nghiệm và nhận tư vấn tốt nhất!
        </Paragraph>
      </>
    )
  },
  'ipad-sinh-vien': {
    title: 'Top các dòng iPad tốt nhất cho sinh viên năm 2026',
    date: '02/05/2026',
    img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1600',
    content: (
      <>
        <Paragraph className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-black pl-4 mb-8">
          Máy tính bảng đã trở thành công cụ học tập không thể thiếu. Khám phá ngay những mẫu iPad tốt nhất 
          dành riêng cho các bạn sinh viên trong năm học mới.
        </Paragraph>

        <Title level={3}>1. iPad Air M4 - Hiệu năng vượt trội</Title>
        <Paragraph className="text-lg leading-relaxed mb-6">
          Trang bị chip M4, iPad Air mới cân đẹp mọi tác vụ từ ghi chú, chỉnh sửa ảnh đến xử lý video nhẹ nhàng. 
          Khả năng tương thích Apple Pencil Pro giúp việc học tập trở nên sáng tạo hơn bao giờ hết.
        </Paragraph>

        <Title level={3}>2. iPad Gen 10 - Ngon, bổ, rẻ</Title>
        <Paragraph className="text-lg leading-relaxed mb-6">
          Dù đã ra mắt một thời gian nhưng iPad Gen 10 vẫn giữ vững ngôi vương phân khúc giáo dục. 
          Thiết kế hiện đại, cổng USB-C tiện lợi và mức giá cực dễ tiếp cận cho sinh viên.
        </Paragraph>

        <Title level={3}>3. iPad Pro M4 - Cho dân chuyên thiết kế</Title>
        <Paragraph className="text-lg leading-relaxed mb-6">
          Nếu bạn theo học kiến trúc, đồ họa hay quay dựng, iPad Pro M4 là công cụ không thể thay thế. 
          Màn hình Tandem OLED rực rỡ và sức mạnh xử lý ngang ngửa laptop cao cấp.
        </Paragraph>
      </>
    )
  },
  'khuyen-mai-thang-5': {
    title: 'CHƯƠNG TRÌNH KHUYẾN MÃI THÁNG 5 - ĐÓN HÈ CỰC CHẤT, TMSHOP LO TẤT!',
    date: '01/05/2026',
    img: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?q=80&w=1600',
    content: (
      <>
        <Paragraph className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-black pl-4 mb-8">
          Hè tới rồi! TMShop bùng nổ hàng ngàn ưu đãi để bạn sẵn sàng cho những chuyến đi xa.
        </Paragraph>

        <Title level={3}>🔥 Deal Hot Không Thể Bỏ Lỡ:</Title>
        <ul className="list-disc pl-8 space-y-4 text-lg">
          <li><strong>iPhone 15 Series:</strong> Giảm ngay 2.000.000đ khi thu cũ đổi mới.</li>
          <li><strong>MacBook Air M2/M3:</strong> Tặng kèm bộ quà trị giá 1.500.000đ cho sinh viên.</li>
          <li><strong>Phụ kiện Apple:</strong> Đồng giá từ 290.000đ (Ốp lưng, cáp sạc chính hãng).</li>
          <li><strong>Apple Watch:</strong> Ưu đãi 15% khi mua kèm iPhone.</li>
        </ul>

        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 my-8">
          <Title level={4} className="!text-blue-700 !mt-0">Đặc quyền tại TMShop:</Title>
          <ul className="list-none p-0 space-y-2">
            <li>✅ Trả góp 0% lãi suất.</li>
            <li>✅ Bảo hành 12 tháng tại các trung tâm Apple ủy quyền.</li>
            <li>✅ Giao hàng nhanh hỏa tốc trong 2h.</li>
          </ul>
        </div>

        <Paragraph className="text-lg font-bold text-center mt-10 text-red-600 uppercase">
          Thời gian áp dụng: 01/05/2026 - 31/05/2026
        </Paragraph>
      </>
    )
  }
};

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const news = newsData[id || ''];

  if (!news) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <Title level={2}>Không tìm thấy bài viết</Title>
        <Button icon={<LeftOutlined />} onClick={() => navigate('/')} className="mt-4 rounded-xl font-bold">Quay lại trang chủ</Button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-screen"
    >
      {/* Breadcrumb */}
      <div className="max-w-5xl mx-auto pt-8 px-4">
        <Breadcrumb items={[
          { title: <a onClick={() => navigate('/')}>Trang chủ</a> },
          { title: <a onClick={() => navigate('/')}>Tin tức</a> },
          { title: news.title },
        ]} />
      </div>

      <div className="max-w-4xl mx-auto py-12 px-4">
        <Title className="!text-[#1d1d1f] !font-black !text-4xl md:!text-5xl leading-tight mb-6">
          {news.title}
        </Title>

        <div className="flex items-center gap-6 text-gray-500 mb-10 text-[14px]">
          <div className="flex items-center gap-2">
            <UserOutlined />
            <span>TMShop Team</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarOutlined />
            <span>{news.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <EyeOutlined />
            <span>1,234 lượt xem</span>
          </div>
        </div>

        <div className="mb-12 rounded-[32px] overflow-hidden shadow-2xl">
          <img src={news.img} alt={news.title} className="w-full h-auto object-cover" />
        </div>

        <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-[#1d1d1f]">
          {news.content}
        </div>

        <Divider className="my-16" />

        <div className="flex flex-col items-center gap-6">
          <Title level={3} className="!m-0">Bạn thấy bài viết này hữu ích?</Title>
          <div className="flex gap-4">
            <Button size="large" className="rounded-full px-10 border-blue-600 text-blue-600 font-bold h-12">Chia sẻ Facebook</Button>
            <Button size="large" type="primary" className="rounded-full px-10 !bg-black border-none font-bold h-12" onClick={() => navigate('/')}>Xem các ưu đãi khác</Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsDetail;
