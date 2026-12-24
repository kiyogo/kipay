import type { PhotoId } from '../components/RealPhoto';

export type IndustryLayoutStyle =
  | 'fullbleed'
  | 'lookbook'
  | 'asymmetric-pair'
  | 'panorama'
  | 'split-dark';

export interface IndustrySpec {
  slug: string;
  name: string;
  shortTag: string;
  headline: string;
  subtitle: string;
  sectionHeading: string;
  layout: IndustryLayoutStyle;
  primaryPhoto: PhotoId;
  primaryAlt: string;
  secondaryPhoto: PhotoId;
  secondaryAlt: string;
  keyPoints: { title: string; detail: string }[];
  recommendedNoteFormat: string;
  exampleAmount: number;
  featuredBankCodes: string[];
  featuredPlatforms?: string[];
}

export const INDUSTRY_PAGES: IndustrySpec[] = [
  {
    slug: 'quan-ca-phe',
    name: 'Quán cà phê',
    shortTag: 'Quán cà phê',
    headline: 'Quét mã tại quầy, giảm chờ giờ cao điểm.',
    subtitle: 'Chuẩn VietQR giúp khách mở ứng dụng ngân hàng chuyển đúng số tiền ly nước chỉ trong một thao tác quét.',
    sectionHeading: 'Khách tự quét mã, pha chế không bị gián đoạn.',
    layout: 'fullbleed',
    primaryPhoto: 'art-v5-cafe-human-kipay',
    primaryAlt: 'Quầy pha chế quán cà phê Việt Nam cùng màn hình thanh toán KiPay',
    secondaryPhoto: 'photo-saigon-cafe',
    secondaryAlt: 'Không gian quán cà phê Sài Gòn buổi tối',
    keyPoints: [
      { title: 'Không cần nhập tay số tiền', detail: 'Mã QR động điền sẵn tổng đơn hàng, hạn chế nhầm lẫn khi quán đông khách.' },
      { title: 'Gắn mã bàn hoặc mã ca', detail: 'Nội dung chuyển khoản chứa ký hiệu quầy giúp cuối ngày đối soát nhanh.' },
      { title: 'Tiền về thẳng tài khoản chủ quán', detail: 'Giao dịch NAPAS 247 đi trực tiếp giữa hai ngân hàng, không giữ tiền qua ví trung gian.' },
    ],
    recommendedNoteFormat: 'CF Q1 DON 104',
    exampleAmount: 65000,
    featuredBankCodes: ['VCB', 'MB', 'TCB', 'ACB'],
  },
  {
    slug: 'nha-hang',
    name: 'Nhà hàng',
    shortTag: 'Quầy thu ngân',
    headline: 'Thanh toán ngay tại bàn, gọn nhẹ cho thu ngân.',
    subtitle: 'Hiển thị mã VietQR kèm số bàn và tổng hóa đơn trực tiếp trên phiếu tính tiền hoặc màn hình quầy.',
    sectionHeading: 'Tách rõ từng hóa đơn và số bàn ngay trên giao dịch.',
    layout: 'panorama',
    primaryPhoto: 'art-v5-restaurant-kipay',
    primaryAlt: 'Không gian nhà hàng cùng màn hình thanh toán Bếp Phố trên KiPay',
    secondaryPhoto: 'photo-checkout-smile',
    secondaryAlt: 'Nhân viên thu ngân phục vụ khách tại quầy',
    keyPoints: [
      { title: 'Tách rõ từng bàn và hóa đơn', detail: 'Gắn số bàn vào nội dung chuyển khoản giúp thu ngân nhận diện đúng giao dịch.' },
      { title: 'Chấp nhận hầu hết ứng dụng ngân hàng', detail: 'Chuẩn chung VietQR tương thích với danh bạ 78 ngân hàng và tổ chức tại Việt Nam.' },
      { title: 'Giảm phụ thuộc tiền mặt lẻ', detail: 'Khách dùng ngay ứng dụng ngân hàng sẵn có trên điện thoại để thanh toán.' },
    ],
    recommendedNoteFormat: 'BAN 12 HD 809',
    exampleAmount: 480000,
    featuredBankCodes: ['VCB', 'BIDV', 'ICB', 'MB'],
  },
  {
    slug: 'cua-hang-ban-le',
    name: 'Cửa hàng bán lẻ',
    shortTag: 'Cửa hàng',
    headline: 'Tách bạch giao dịch từng cửa hàng trên một chuẩn QR.',
    subtitle: 'Dễ dàng kiểm soát dòng tiền chuyển khoản từ cửa hàng độc lập đến điểm bán nhiều thu ngân.',
    sectionHeading: 'Giảm sai sót ở quầy thu ngân mọi khung giờ.',
    layout: 'asymmetric-pair',
    primaryPhoto: 'art-v5-phone-sunlit',
    primaryAlt: 'Tay cầm iPhone hiển thị màn hình mã QR KiPay ngoài ánh sáng tự nhiên',
    secondaryPhoto: 'photo-supermarket',
    secondaryAlt: 'Kệ hàng thực phẩm tươi trong cửa hàng bán lẻ',
    keyPoints: [
      { title: 'Đồng nhất cách đặt mã đơn', detail: 'Chuẩn hóa cú pháp nội dung theo mã cửa hàng và mã hóa đơn.' },
      { title: 'Hạn chế chụp ảnh biên lai', detail: 'Nội dung và số tiền khóa sẵn trong mã VietQR giảm sai sót khi kiểm tra.' },
      { title: 'Chuyển mạch NAPAS 247 liên ngân hàng', detail: 'Hỗ trợ chuyển khoản nhanh ngoài giờ hành chính và cuối tuần.' },
    ],
    recommendedNoteFormat: 'CH02 INV 4421',
    exampleAmount: 320000,
    featuredBankCodes: ['MB', 'ACB', 'VPB', 'TPB'],
  },
  {
    slug: 'thuong-mai-dien-tu',
    name: 'Thương mại điện tử',
    shortTag: 'Bán hàng trực tuyến',
    headline: 'Khách quét mã trên trang thanh toán, kho vận rõ đơn hơn.',
    subtitle: 'Nhúng ảnh VietQR chứa sẵn mã đơn hàng vào trang checkout để khách không phải gõ lại số tài khoản.',
    sectionHeading: 'Đơn hàng khớp sẵn số tiền và mã định danh.',
    layout: 'split-dark',
    primaryPhoto: 'art-v5-ecommerce-kipay',
    primaryAlt: 'Kho đóng gói đơn hàng cùng màn hình thanh toán Kiyo Mart trên KiPay',
    secondaryPhoto: 'photo-code-laptop',
    secondaryAlt: 'Lập trình viên tích hợp trang thanh toán trực tuyến',
    keyPoints: [
      { title: 'Nhúng bằng chuẩn img.vietqr.io', detail: 'Sinh ảnh mã QR đúng số tiền và mã đơn ngay tại bước đặt hàng.' },
      { title: 'Phù hợp hệ sinh thái web phổ biến', detail: 'Có thể kết hợp với WooCommerce, Shopify, WordPress hoặc website tự xây.' },
      { title: 'Chuẩn hóa bước đối chiếu đơn', detail: 'Giảm tình trạng khách chuyển thiếu số tiền hoặc quên ghi mã đơn.' },
    ],
    recommendedNoteFormat: 'ORD 2026881',
    exampleAmount: 890000,
    featuredBankCodes: ['VCB', 'MB', 'ACB', 'TCB'],
    featuredPlatforms: ['WooCommerce', 'Shopify', 'WordPress'],
  },
  {
    slug: 'thoi-trang',
    name: 'Cửa hàng thời trang',
    shortTag: 'Thời trang',
    headline: 'Trải nghiệm thanh toán tinh gọn, giữ trọn không gian thương hiệu.',
    subtitle: 'Thay thế bảng số tài khoản in rối mắt bằng mã VietQR rõ nét tại quầy thử đồ và thu ngân.',
    sectionHeading: 'Giữ trọn sự tinh tế ở quầy boutique lẫn đơn online.',
    layout: 'lookbook',
    primaryPhoto: 'art-v5-shop-kipay',
    primaryAlt: 'Cửa hàng thời trang boutique cùng màn hình chọn phương thức thanh toán KiPay',
    secondaryPhoto: 'photo-boutique',
    secondaryAlt: 'Kệ trưng bày sản phẩm trong showroom thời trang',
    keyPoints: [
      { title: 'Thẩm mỹ sạch cho quầy boutique', detail: 'Mẫu hiển thị gọn gàng giúp giữ sự tinh tế của không gian trưng bày.' },
      { title: 'Hỗ trợ bán tại chỗ lẫn đặt online', detail: 'Một quy chuẩn nội dung cho cả khách mua tại showroom và khách đặt từ xa.' },
      { title: 'Đa ngân hàng cho khách hàng trẻ', detail: 'Khách dùng MB, Techcombank, TPBank, VIB hay Vietcombank đều quét mượt.' },
    ],
    recommendedNoteFormat: 'BTQ 2312 A09',
    exampleAmount: 1250000,
    featuredBankCodes: ['TCB', 'TPB', 'MB', 'VIB'],
  },
  {
    slug: 'khach-san-homestay',
    name: 'Khách sạn',
    shortTag: 'Đặt phòng',
    headline: 'Nhận cọc phòng rõ mã đặt chỗ, lễ tân đối chiếu tức thì.',
    subtitle: 'Gửi ảnh VietQR chứa sẵn mã booking cho khách xác nhận cọc trước khi nhận phòng.',
    sectionHeading: 'Rõ ràng từng khoản cọc và phụ thu theo mã booking.',
    layout: 'fullbleed',
    primaryPhoto: 'art-v5-hotel-kipay',
    primaryAlt: 'Khu nghỉ dưỡng ven biển cùng màn hình đặt cọc Làng Biển Resort trên KiPay',
    secondaryPhoto: 'photo-ninhbinh',
    secondaryAlt: 'Cảnh quan du lịch Tràng An Ninh Bình Việt Nam',
    keyPoints: [
      { title: 'Gắn mã booking vào từng khoản cọc', detail: 'Giảm nhầm lẫn giữa nhiều khách chuyển khoản đặt phòng cùng ngày.' },
      { title: 'Thuận tiện cho khách gửi từ xa', detail: 'Gửi trực tiếp ảnh mã VietQR qua tin nhắn xác nhận đặt phòng.' },
      { title: 'Minh bạch số tiền cọc và phụ thu', detail: 'Mỗi khoản thanh toán có thể sinh mã QR riêng với đúng số tiền cần thu.' },
    ],
    recommendedNoteFormat: 'BK 2412 P302',
    exampleAmount: 1500000,
    featuredBankCodes: ['VCB', 'BIDV', 'ACB', 'STB'],
  },
  {
    slug: 'giao-duc-dao-tao',
    name: 'Giáo dục',
    shortTag: 'Học phí',
    headline: 'Chuẩn hóa nội dung chuyển khoản học phí theo mã học viên.',
    subtitle: 'Giúp bộ phận học vụ tránh tình trạng phụ huynh chuyển khoản quên ghi họ tên hoặc mã lớp.',
    sectionHeading: 'Phân loại học phí theo mã lớp ngay khi nhận tiền.',
    layout: 'asymmetric-pair',
    primaryPhoto: 'photo-education',
    primaryAlt: 'Học viên và giảng viên trao đổi tại trung tâm đào tạo',
    secondaryPhoto: 'photo-office',
    secondaryAlt: 'Không gian học tập và văn phòng hiện đại',
    keyPoints: [
      { title: 'Gắn sẵn mã học viên', detail: 'Thông tin addInfo chứa đúng mã định danh giúp kế toán phân loại nhanh.' },
      { title: 'Dễ gửi kèm thông báo học phí', detail: 'Mỗi thông báo đóng học phí đính kèm một mã VietQR tương ứng.' },
      { title: 'Giảm sai sót đầu kỳ khai giảng', detail: 'Hạn chế nhập sai số tài khoản hoặc thiếu học phí khi cao điểm tuyển sinh.' },
    ],
    recommendedNoteFormat: 'HP HV2045 K12',
    exampleAmount: 2400000,
    featuredBankCodes: ['BIDV', 'ICB', 'VCB', 'ACB'],
  },
  {
    slug: 'spa-lam-dep',
    name: 'Spa',
    shortTag: 'Lịch hẹn',
    headline: 'Thanh toán nhẹ nhàng tại lễ tân, không làm gián đoạn trải nghiệm.',
    subtitle: 'Quét mã VietQR nhanh cho cả tiền cọc giữ lịch lẫn thanh toán gói liệu trình tại quầy.',
    sectionHeading: 'Mượt mà từ đặt cọc giữ lịch đến tất toán tại quầy.',
    layout: 'lookbook',
    primaryPhoto: 'photo-checkout-smile',
    primaryAlt: 'Quầy lễ tân salon và spa tiếp đón khách hàng',
    secondaryPhoto: 'photo-cafe-laptop',
    secondaryAlt: 'Không gian dịch vụ tối giản ánh sáng tự nhiên',
    keyPoints: [
      { title: 'Thu cọc giữ lịch gọn gàng', detail: 'Gửi mã QR kèm mã lịch hẹn để khách xác nhận trước giờ đến.' },
      { title: 'Thanh toán gói dịch vụ tại quầy', detail: 'Hiển thị rõ số tiền trên màn hình lễ tân để khách quét trong vài giây.' },
      { title: 'Quản lý rõ từng chi nhánh', detail: 'Ký hiệu chi nhánh trong nội dung chuyển khoản giúp tổng hợp doanh thu cuối ngày.' },
    ],
    recommendedNoteFormat: 'SPA Q3 LH88',
    exampleAmount: 650000,
    featuredBankCodes: ['VCB', 'TCB', 'MB', 'VPB'],
  },
  {
    slug: 'logistics-van-tai',
    name: 'Vận tải',
    shortTag: 'Giao nhận',
    headline: 'Chuyển khoản thay tiền mặt ngay tại điểm giao hàng.',
    subtitle: 'Tạo mã VietQR gắn mã vận đơn để người nhận thanh toán trực tiếp về tài khoản đơn vị vận chuyển.',
    sectionHeading: 'Khớp chính xác khoản thu hộ trên từng mã vận đơn.',
    layout: 'panorama',
    primaryPhoto: 'photo-packaging',
    primaryAlt: 'Hệ thống kho vận và phân loại hàng hóa',
    secondaryPhoto: 'photo-saigon-skyline',
    secondaryAlt: 'Thành phố Hồ Chí Minh trung tâm giao thương',
    keyPoints: [
      { title: 'Gắn trực tiếp mã vận đơn', detail: 'Mỗi kiện hàng có mã QR riêng giúp đối chiếu chính xác khoản thu hộ.' },
      { title: 'Giảm rủi ro giữ tiền mặt trên đường', detail: 'Tiền đi thẳng vào tài khoản ngân hàng thay vì nhân viên phải mang tiền mặt về kho.' },
      { title: 'Hoạt động 24/7 theo NAPAS', detail: 'Phù hợp nhịp giao hàng buổi tối và ngày cuối tuần.' },
    ],
    recommendedNoteFormat: 'VD 8892014',
    exampleAmount: 420000,
    featuredBankCodes: ['VCB', 'MB', 'BIDV', 'OCB'],
  },
  {
    slug: 'phan-mem-saas',
    name: 'Phần mềm SaaS',
    shortTag: 'API thanh toán',
    headline: 'Chuẩn mở cho đội ngũ kỹ thuật tự xây luồng thanh toán.',
    subtitle: 'Kết hợp chuẩn ảnh VietQR, danh bạ mã BIN công khai và xác thực chữ ký HMAC-SHA256.',
    sectionHeading: 'Tích hợp dựa trên chuẩn mở, rõ ràng từng thông số.',
    layout: 'split-dark',
    primaryPhoto: 'art-v5-api-diagonal',
    primaryAlt: 'Màn hình kết nối API và bảng quản lý giao dịch thực tế của KiPay',
    secondaryPhoto: 'photo-team',
    secondaryAlt: 'Đội ngũ kỹ thuật làm việc cùng nhau',
    keyPoints: [
      { title: 'Dữ liệu 78 ngân hàng qua JSON chuẩn', detail: 'Đồng bộ mã BIN và logo từ nguồn công khai api.vietqr.io/v2/banks.' },
      { title: 'Ký số Webhook bằng HMAC-SHA256', detail: 'Bảo vệ endpoint nhận thông báo bằng so sánh constant-time chuẩn RFC 2104.' },
      { title: 'Tương thích đa ngôn ngữ backend', detail: 'Áp dụng trực tiếp cho Node.js, PHP, Laravel, Python, FastAPI và Go.' },
    ],
    recommendedNoteFormat: 'SAAS INV 901',
    exampleAmount: 500000,
    featuredBankCodes: ['MB', 'ACB', 'VCB', 'OCB'],
    featuredPlatforms: ['Node.js', 'Python', 'PHP', 'Go', 'n8n'],
  },
  {
    slug: 'sieu-thi-mini',
    name: 'Siêu thị mini',
    shortTag: 'Bán lẻ nhanh',
    headline: 'Quét mã nhanh tại làn thu ngân giờ tan tầm.',
    subtitle: 'Giảm ùn tắc ở quầy tính tiền nhờ mã VietQR động hiển thị đúng tổng hóa đơn từng giỏ hàng.',
    sectionHeading: 'Nhịp thu ngân nhanh, hạn chế đếm tiền lẻ.',
    layout: 'asymmetric-pair',
    primaryPhoto: 'photo-supermarket',
    primaryAlt: 'Không gian siêu thị mini và kệ thực phẩm tươi',
    secondaryPhoto: 'photo-pos-market',
    secondaryAlt: 'Thanh toán không tiếp xúc tại quầy thực phẩm tươi',
    keyPoints: [
      { title: 'Khớp tự động từng giỏ hàng', detail: 'Mỗi hóa đơn sinh một mã VietQR điền sẵn số tiền để khách quét ngay tại quầy.' },
      { title: 'Nhận diện rõ từng ca bán hàng', detail: 'Gắn ký hiệu quầy thu ngân vào nội dung chuyển khoản giúp chốt ca nhanh cuối ngày.' },
      { title: 'Hạn chế tiền mặt lẻ giờ cao điểm', detail: 'Khách mở ứng dụng ngân hàng quen dùng là hoàn tất giao dịch trong vài giây.' },
    ],
    recommendedNoteFormat: 'ST Q1 CA2 512',
    exampleAmount: 245000,
    featuredBankCodes: ['VCB', 'MB', 'ICB', 'BIDV'],
  },
  {
    slug: 'tiem-banh-do-uong',
    name: 'Tiệm bánh',
    shortTag: 'Đồ uống mang đi',
    headline: 'Thu tiền gọn đẹp trên mặt quầy bánh và trà sữa.',
    subtitle: 'Kết hợp màn hình cảm ứng POS, loa thông báo và mã VietQR rõ nét cho khách mua mang đi.',
    sectionHeading: 'Từ chọn món trên màn hình đến quét mã một chạm.',
    layout: 'fullbleed',
    primaryPhoto: 'photo-pos-cafe-card',
    primaryAlt: 'Quầy tiệm bánh và đồ uống với màn hình POS hai mặt',
    secondaryPhoto: 'photo-pos-counter-menu',
    secondaryAlt: 'Màn hình cảm ứng hiển thị thực đơn bánh ngọt và đồ uống',
    keyPoints: [
      { title: 'Đổi mã theo từng đơn mang đi', detail: 'Mã QR tự cập nhật đúng giá trị khay bánh hoặc ly nước ngay khi thu ngân chốt bill.' },
      { title: 'Xác nhận ngay bằng loa thông báo', detail: 'Nhân viên vừa đóng gói vừa nghe rõ số tiền về mà không cần cầm điện thoại kiểm tra.' },
      { title: 'Gọn gàng trên quầy kính nhỏ', detail: 'Ít dây cáp, giữ nguyên vẻ tinh tế của khu vực trưng bày bánh ngọt.' },
    ],
    recommendedNoteFormat: 'BAK Q3 DON 88',
    exampleAmount: 135000,
    featuredBankCodes: ['TCB', 'MB', 'ACB', 'TPB'],
  },
  {
    slug: 'phong-kham-nha-thuoc',
    name: 'Phòng khám',
    shortTag: 'Y tế tại quầy',
    headline: 'Thanh toán phí khám và đơn thuốc rõ từng mã hồ sơ.',
    subtitle: 'Tạo mã VietQR đúng số tiền viện phí hoặc toa thuốc để quầy lễ tân đối chiếu chính xác.',
    sectionHeading: 'Rõ ràng từng khoản thu theo mã bệnh nhân.',
    layout: 'panorama',
    primaryPhoto: 'photo-pos-terminal',
    primaryAlt: 'Thiết bị thu tiền gọn nhẹ tại quầy lễ tân phòng khám',
    secondaryPhoto: 'photo-office',
    secondaryAlt: 'Không gian lễ tân và vận hành chuyên nghiệp',
    keyPoints: [
      { title: 'Gắn mã hồ sơ vào nội dung chuyển khoản', detail: 'Giúp bộ phận thu ngân và kế toán phân loại đúng từng hóa đơn khám hoặc mua thuốc.' },
      { title: 'Không giữ tiền qua ví trung gian', detail: 'Khoản thu đi thẳng về tài khoản ngân hàng của phòng khám hoặc nhà thuốc.' },
      { title: 'Hoạt động ổn định cả ca tối và cuối tuần', detail: 'Chuyển nhanh NAPAS 247 hỗ trợ liên tục ngoài giờ hành chính.' },
    ],
    recommendedNoteFormat: 'PK BN1042 HD9',
    exampleAmount: 380000,
    featuredBankCodes: ['VCB', 'BIDV', 'ICB', 'ACB'],
  },
  {
    slug: 'ho-kinh-doanh',
    name: 'Hộ kinh doanh',
    shortTag: 'Bán hàng cá nhân',
    headline: 'Tách bạch rõ tiền bán hàng với chi tiêu cá nhân.',
    subtitle: 'Trang bị bảng mã VietQR, loa thông báo và quy ước mã đơn gọn nhẹ cho cửa hàng gia đình.',
    sectionHeading: 'Đơn giản cho người bán nhỏ lẻ, dễ dùng ngay từ ngày đầu.',
    layout: 'lookbook',
    primaryPhoto: 'photo-pos-retail',
    primaryAlt: 'Khách hàng chạm điện thoại thanh toán tại quầy bếp nhỏ',
    secondaryPhoto: 'photo-speaker-flatlay',
    secondaryAlt: 'Loa thông báo để bàn nhỏ gọn cho hộ kinh doanh',
    keyPoints: [
      { title: 'Không cần cài đặt phức tạp', detail: 'In ngay bảng mã VietQR chuẩn logo ngân hàng đặt cạnh quầy bán hàng.' },
      { title: 'Nghe ngay số tiền khách chuyển', detail: 'Loa thông báo giúp chủ tiệm yên tâm giao hàng khi tay đang bận phục vụ.' },
      { title: 'Dễ dàng kiểm tra cuối ngày', detail: 'Gắn ký hiệu ngắn gọn giúp cộng sổ thu nhanh chóng mà không sót đơn.' },
    ],
    recommendedNoteFormat: 'SHOP HD 204',
    exampleAmount: 185000,
    featuredBankCodes: ['VCB', 'MB', 'VBA', 'ACB'],
  },
  {
    slug: 'chuoi-cua-hang',
    name: 'Chuỗi cửa hàng',
    shortTag: 'Nhiều chi nhánh',
    headline: 'Đồng bộ doanh thu nhiều điểm bán trên một quy chuẩn.',
    subtitle: 'Gắn tiền tố chi nhánh và mã quầy vào từng mã VietQR để tổng hợp dòng tiền rõ ràng cuối ngày.',
    sectionHeading: 'Quản lý thống nhất từ chi nhánh trung tâm đến vùng ven.',
    layout: 'split-dark',
    primaryPhoto: 'photo-pos-tablet-menu',
    primaryAlt: 'Thu ngân phục vụ khách trên màn hình POS tại cửa hàng chuỗi',
    secondaryPhoto: 'ui-dashboard',
    secondaryAlt: 'Bảng tổng quan theo dõi doanh thu nhiều điểm bán KiPay',
    keyPoints: [
      { title: 'Tách sổ theo từng mã chi nhánh', detail: 'Nội dung chuyển khoản mang ký hiệu riêng giúp phân tách doanh thu từng cửa hàng tức thì.' },
      { title: 'Đồng nhất trải nghiệm tại mọi quầy', detail: 'Cùng một mẫu hiển thị VietQR và trang thanh toán cho toàn bộ điểm bán.' },
      { title: 'Đối soát tập trung cho kế toán', detail: 'Hạn chế thu thập sao kê rời rạc từ từng quản lý cửa hàng.' },
    ],
    recommendedNoteFormat: 'CN05 B02 910',
    exampleAmount: 540000,
    featuredBankCodes: ['VCB', 'TCB', 'MB', 'VPB'],
  },
  {
    slug: 'dich-vu-truc-tuyen',
    name: 'Dịch vụ trực tuyến',
    shortTag: 'Thanh toán từ xa',
    headline: 'Thu phí dịch vụ và gia hạn gói gọn qua một liên kết.',
    subtitle: 'Gửi nhanh trang thanh toán chứa sẵn mã VietQR động cho khách hàng đặt dịch vụ qua mạng.',
    sectionHeading: 'Khách quét mã trên điện thoại, xác nhận đơn rõ ràng.',
    layout: 'asymmetric-pair',
    primaryPhoto: 'photo-studio-desk',
    primaryAlt: 'Không gian làm việc của đội ngũ cung cấp dịch vụ trực tuyến',
    secondaryPhoto: 'ui-ecommerce',
    secondaryAlt: 'Trang xác nhận thanh toán trực tuyến KiPay',
    keyPoints: [
      { title: 'Không cần hỏi lại số tài khoản', detail: 'Mỗi liên kết hiển thị sẵn tên đơn vị, mã hợp đồng, số tiền và mã QR động.' },
      { title: 'Lưu vết rõ ràng mã tham chiếu', detail: 'Thuận tiện gửi biên nhận điện tử và tra cứu khi khách cần đối chiếu.' },
      { title: 'Phù hợp dịch vụ định kỳ và đặt trước', detail: 'Áp dụng nhanh cho tư vấn, thiết kế, lưu trữ web, sửa chữa và đặt lịch từ xa.' },
    ],
    recommendedNoteFormat: 'DV HD 3319',
    exampleAmount: 950000,
    featuredBankCodes: ['MB', 'ACB', 'VCB', 'TPB'],
  },
];

export type ProductCategory = 'counter' | 'gateway' | 'software';

export interface ProductGalleryItem {
  photo: PhotoId;
  alt: string;
  label?: string;
}

export interface ProductSpec {
  slug: string;
  name: string;
  category: ProductCategory;
  eyebrow: string;
  headline: string;
  lead: string;
  photo: PhotoId;
  photoAlt: string;
  secondaryPhoto?: PhotoId;
  secondaryAlt?: string;
  gallery: ProductGalleryItem[];
  sections: { heading: string; body: string }[];
  evidenceId: string;
  ctaLabel: string;
  ctaTo: string;
}

export const PRODUCT_CATEGORIES: { key: ProductCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả sản phẩm' },
  { key: 'counter', label: 'Thiết bị tại quầy' },
  { key: 'gateway', label: 'Cổng thanh toán' },
  { key: 'software', label: 'Phần mềm vận hành' },
];

export const PRODUCT_PAGES: ProductSpec[] = [
  {
    slug: 'loa-thong-bao',
    name: 'Loa thông báo',
    category: 'counter',
    eyebrow: 'Thiết bị báo chuyển khoản tại quầy',
    headline: 'Nghe ngay số tiền về tài khoản mà không cần cầm điện thoại',
    lead: 'Loa thông báo đọc to chính xác số tiền ngay khi khách chuyển khoản mã VietQR thành công, giúp thu ngân và nhân viên pha chế giữ nhịp phục vụ giờ cao điểm.',
    photo: 'photo-speaker-flatlay',
    photoAlt: 'Loa thông báo để bàn nhỏ gọn tông cam cạnh máy tính tại quầy',
    secondaryPhoto: 'ui-paid-card',
    secondaryAlt: 'Xác nhận thanh toán thành công 115.000 đ',
    gallery: [
      { photo: 'photo-speaker-desk-mini', alt: 'Loa thông báo kết nối trực tiếp cùng điện thoại tại quầy thu ngân', label: 'Kết nối qua điện thoại' },
      { photo: 'photo-speaker-iphone', alt: 'Loa để bàn màu xám nhạt đặt gọn cạnh điện thoại trên mặt gỗ quầy', label: 'Gọn nhẹ trên mặt quầy' },
      { photo: 'ui-paid-card', alt: 'Màn hình xác nhận thanh toán thành công trên KiPay', label: 'Khớp đúng số tiền về' },
      { photo: 'art-vn-cafe-counter', alt: 'Quầy cà phê Việt Nam sử dụng thông báo nhận tiền chuyển khoản', label: 'Giữ nhịp giờ cao điểm' },
    ],
    sections: [
      {
        heading: 'Xác nhận bằng âm thanh ngay khi có tiền về',
        body: 'Nhân viên không phải chạy lại kiểm tra ảnh chụp màn hình hay mở ứng dụng ngân hàng liên tục. Khi có giao dịch hợp lệ, loa phát thông báo số tiền rõ ràng ngay tại quầy.',
      },
      {
        heading: 'Giảm nhầm lẫn ảnh chụp biên lai giả',
        body: 'Thông báo chỉ phát dựa trên biến động thực tế của tài khoản nhận tiền, giúp chủ quán và thu ngân tránh rủi ro giao nhầm hàng hoặc sót đơn lúc đông khách.',
      },
      {
        heading: 'Phù hợp cho mọi quầy thu ngân nhỏ đến chuỗi cửa hàng',
        body: 'Gọn nhẹ, đặt cạnh bảng mã VietQR tại quán cà phê, quán ăn, tiệm tạp hóa, nhà thuốc, quầy lễ tân hoặc sạp chợ.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Thử tạo mã QR đặt cạnh loa',
    ctaTo: '/vietqr',
  },
  {
    slug: 'cong-thanh-toan',
    name: 'Cổng thanh toán',
    category: 'gateway',
    eyebrow: 'Trang thanh toán hợp nhất',
    headline: 'Nhiều cách thanh toán gọn trong một trang duy nhất',
    lead: 'Tập hợp chuyển khoản VietQR, thẻ ATM nội địa NAPAS, thẻ quốc tế Visa, Mastercard, JCB và ví điện tử trên cùng một giao diện đơn giản cho người mua.',
    photo: 'art-v5-diagonal-checkout',
    photoAlt: 'Giao diện cổng thanh toán hợp nhất KiPay',
    secondaryPhoto: 'ui-fashion',
    secondaryAlt: 'Trang chọn phương thức thanh toán Mộc Linen',
    gallery: [
      { photo: 'photo-pos-tap-orange', alt: 'Chạm thẻ không tiếp xúc trên thiết bị thu tiền hiện đại', label: 'Chấp nhận thẻ chạm' },
      { photo: 'ui-fashion', alt: 'Trang chọn phương thức thanh toán Mộc Linen trên KiPay', label: 'Chọn cách trả quen dùng' },
      { photo: 'photo-pos-terminal', alt: 'Cắm thẻ Visa vào đầu đọc thanh toán tại quầy cà phê', label: 'Hỗ trợ thẻ quốc tế' },
      { photo: 'ui-ecommerce', alt: 'Trang thanh toán đơn hàng trực tuyến Kiyo Mart', label: 'Tối ưu đặt hàng online' },
    ],
    sections: [
      {
        heading: 'Chủ động hiển thị phương thức khách quen dùng',
        body: 'Từ quét mã VietQR trên ứng dụng ngân hàng đến thẻ nội địa và thẻ quốc tế, người mua chỉ cần chọn một cách thanh toán rõ ràng ngay trên màn hình.',
      },
      {
        heading: 'Đếm ngược thời gian và tự điền thông tin đơn',
        body: 'Mỗi phiên thanh toán giữ sẵn tên cửa hàng, mã đơn hàng, số tiền và nội dung chuyển khoản để khách sao chép một chạm hoặc quét mã không sai lệch.',
      },
      {
        heading: 'Gọn gàng trên cả điện thoại lẫn máy tính',
        body: 'Bố cục rõ nét, dễ đọc trong mọi điều kiện ánh sáng, giúp khách hàng hoàn tất giao dịch nhanh chóng ngay ở bước cuối.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Xem trải nghiệm mẫu',
    ctaTo: '/cach-hoat-dong',
  },
  {
    slug: 'may-pos',
    name: 'Máy POS',
    category: 'counter',
    eyebrow: 'Thiết bị thu tiền cầm tay',
    headline: 'Quẹt thẻ và hiện mã VietQR ngay tại bàn hoặc quầy',
    lead: 'Thiết bị POS hỗ trợ thu tiền linh hoạt bằng thẻ ngân hàng và hiển thị mã VietQR động đúng số tiền của từng hóa đơn, kèm in biên lai gọn nhẹ.',
    photo: 'photo-pos-terminal',
    photoAlt: 'Máy POS cầm tay màu trắng nhận thẻ ngân hàng tại quầy cà phê',
    secondaryPhoto: 'photo-pos-tap-orange',
    secondaryAlt: 'Khách hàng chạm thẻ thanh toán trên máy POS không tiếp xúc',
    gallery: [
      { photo: 'photo-pos-tap-orange', alt: 'Chạm thẻ không tiếp xúc trên thiết bị POS nhỏ gọn', label: 'Chạm thẻ một chạm' },
      { photo: 'photo-pos-cafe-card', alt: 'Khách chạm thẻ tại quầy bánh và cà phê có màn hình POS đôi', label: 'Quầy thu ngân đôi màn hình' },
      { photo: 'photo-pos-market', alt: 'Thanh toán thẻ nhanh bằng máy POS cầm tay tại quầy thực phẩm', label: 'Cầm tay di chuyển linh hoạt' },
      { photo: 'photo-pos-retail', alt: 'Khách chạm điện thoại thanh toán vào thiết bị POS tại quầy bếp', label: 'Hỗ trợ chạm điện thoại' },
      { photo: 'photo-pos-billing', alt: 'Đầu đọc thẻ Visa nhỏ gọn tại bàn làm việc cửa hàng thủ công', label: 'Đầu đọc thẻ di động' },
    ],
    sections: [
      {
        heading: 'Một thiết bị cho cả quẹt thẻ và quét mã',
        body: 'Thu ngân chỉ cần nhập số tiền hoặc chọn đơn hàng, máy hiển thị mã VietQR động ngay trên màn hình để khách quét hoặc chạm thẻ trực tiếp.',
      },
      {
        heading: 'Mang tận bàn tính tiền cho nhà hàng',
        body: 'Kết nối không dây giúp nhân viên phục vụ thu tiền ngay tại bàn ăn, quầy bar hoặc khu vực giao nhận mà không cần khách đi lại xếp hàng.',
      },
      {
        heading: 'In biên lai rõ mã tham chiếu đơn hàng',
        body: 'Mỗi giao dịch hoàn tất có mã tham chiếu rõ ràng trên bill giúp nhân viên và kế toán kiểm tra chênh lệch cuối ca nhanh hơn.',
      },
    ],
    evidenceId: 'EV-003',
    ctaLabel: 'Xem giải pháp nhà hàng',
    ctaTo: '/giai-phap/nha-hang',
  },
  {
    slug: 'phan-mem-pos',
    name: 'Phần mềm POS bán hàng',
    category: 'software',
    eyebrow: 'Quản lý bán hàng tại điểm bán',
    headline: 'Gọi món, tính tiền và tạo mã QR khớp từng đơn hàng',
    lead: 'Phần mềm POS kết nối sơ đồ bàn, giỏ hàng tại quầy, in hóa đơn và sinh mã VietQR động tức thì để toàn bộ quy trình bán hàng diễn ra trên một màn hình.',
    photo: 'photo-pos-counter-menu',
    photoAlt: 'Màn hình cảm ứng POS hiển thị thực đơn cà phê kèm đầu đọc thẻ bên cạnh',
    secondaryPhoto: 'photo-pos-tablet-barista',
    secondaryAlt: 'Nhân viên pha chế thao tác gọi món trên máy tính bảng POS',
    gallery: [
      { photo: 'photo-pos-tablet-menu', alt: 'Thu ngân thao tác chọn món trên màn hình POS khi khách chờ tại quầy', label: 'Gọi món trực quan trên cảm ứng' },
      { photo: 'photo-pos-tablet-barista', alt: 'Barista dùng máy tính bảng POS ngay tại quầy pha chế', label: 'Vận hành trên máy tính bảng' },
      { photo: 'photo-pos-counter-receipt', alt: 'Bộ màn hình POS trắng hai mặt tại quầy cà phê hiện đại', label: 'Màn hình quay về phía khách' },
      { photo: 'ui-restaurant', alt: 'Giao diện thanh toán Bếp Phố kết nối phần mềm POS bán hàng', label: 'Mã QR khớp đúng từng bàn' },
    ],
    sections: [
      {
        heading: 'Tạo mã thanh toán đúng bằng số tiền giỏ hàng',
        body: 'Không cần bấm lại số tiền trên máy khác. Thu ngân xác nhận hóa đơn xong là mã VietQR động hiện ngay kèm đúng mã bàn hoặc mã bill.',
      },
      {
        heading: 'Quản lý song song đơn tại chỗ và đơn mang đi',
        body: 'Tách biệt rõ mã giao dịch giữa khách ăn tại bàn, mua mang về và đặt qua mạng giúp quầy pha chế lẫn bếp xử lý đúng thứ tự.',
      },
      {
        heading: 'Tổng hợp doanh thu cuối ca rõ ràng',
        body: 'Mọi hóa đơn chuyển khoản và tiền mặt đều được gắn trạng thái riêng, hạn chế sót đơn hoặc cộng nhầm tiền khi bàn giao ca.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Xem giải pháp quán cà phê',
    ctaTo: '/giai-phap/quan-ca-phe',
  },
  {
    slug: 'phan-mem-ke-toan',
    name: 'Phần mềm kế toán',
    category: 'software',
    eyebrow: 'Sổ sách và đối soát tự động',
    headline: 'Tự phân loại khoản thu và đối soát ngân hàng cuối ngày',
    lead: 'Gắn từng giao dịch chuyển khoản vào đúng mã đơn, đúng chi nhánh và đúng tài khoản ngân hàng, giúp bộ phận kế toán rà soát sổ sách nhanh và minh bạch.',
    photo: 'ui-dashboard',
    photoAlt: 'Bảng tổng quan doanh thu và danh sách giao dịch KiPay',
    secondaryPhoto: 'photo-accounting-desk',
    secondaryAlt: 'Máy tính bỏ túi và báo cáo sổ sách kế toán trên bàn làm việc',
    gallery: [
      { photo: 'photo-accounting-desk', alt: 'Sổ sách tài chính, kính đọc và máy tính bỏ túi khi rà soát số liệu', label: 'Rà soát sổ thu cuối ngày' },
      { photo: 'photo-office', alt: 'Đội ngũ kế toán và tài chính làm việc trên máy tính', label: 'Quản lý tập trung tại văn phòng' },
      { photo: 'photo-studio-desk', alt: 'Bàn làm việc tối giản theo dõi báo cáo giao dịch', label: 'Báo cáo rõ theo từng ca' },
      { photo: 'photo-pos-counter-receipt', alt: 'Quầy thu ngân POS đồng bộ doanh thu thẳng về phần mềm kế toán', label: 'Đồng bộ từ từng quầy' },
    ],
    sections: [
      {
        heading: 'Khớp tự động theo mã giao dịch duy nhất',
        body: 'Mỗi khoản thu mang nội dung chuyển khoản chuẩn hóa giúp hệ thống tự tách rõ đơn hàng nào đã thanh toán đủ, đơn nào thiếu hoặc chuyển thừa.',
      },
      {
        heading: 'Tách sổ thu theo nhiều chi nhánh hoặc tài khoản',
        body: 'Theo dõi đồng thời nhiều tài khoản ngân hàng trên cùng một bảng tổng hợp mà không phải mở từng ứng dụng ngân hàng để dò sao kê thủ công.',
      },
      {
        heading: 'Xuất bảng đối chiếu rõ ràng theo ngày hoặc ca',
        body: 'Lưu trữ đầy đủ thời gian, mã tham chiếu ngân hàng và nội dung gốc phục vụ kiểm tra nội bộ và chốt sổ định kỳ.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Xem cách tổ chức mã đơn',
    ctaTo: '/san-pham/quan-ly-dong-tien',
  },
  {
    slug: 'payment-link',
    name: 'Liên kết thanh toán',
    category: 'gateway',
    eyebrow: 'Thu tiền qua tin nhắn',
    headline: 'Tạo một đường dẫn thu tiền gửi ngay qua Zalo hoặc email',
    lead: 'Không cần xây website phức tạp. Cửa hàng tạo nhanh liên kết thanh toán kèm số tiền và nội dung đơn hàng rồi gửi trực tiếp cho khách qua chat.',
    photo: 'art-v5-hotel-kipay',
    photoAlt: 'Trang đặt cọc phòng Làng Biển Resort qua liên kết thanh toán KiPay',
    secondaryPhoto: 'photo-hotel',
    secondaryAlt: 'Khách sạn và khu nghỉ dưỡng nhận đặt cọc từ xa',
    gallery: [
      { photo: 'photo-hotel', alt: 'Không gian lưu trú nhận đặt cọc từ xa qua liên kết thanh toán', label: 'Thu cọc đặt phòng nhanh' },
      { photo: 'photo-packaging', alt: 'Đóng gói đơn hàng bán online sau khi khách chuyển khoản qua link', label: 'Chốt đơn bán trên mạng xã hội' },
      { photo: 'art-v5-phone-sunlit', alt: 'Khách mở liên kết trên điện thoại thấy ngay mã VietQR động', label: 'Mở trên di động trong một chạm' },
      { photo: 'ui-cafe-qr', alt: 'Mẫu thẻ mã QR hiển thị rõ tên cửa hàng và số tiền', label: 'Thông tin đơn hàng rõ ràng' },
    ],
    sections: [
      {
        heading: 'Chốt đơn ngay trên khung trò chuyện',
        body: 'Phù hợp cho bán hàng trên mạng xã hội, nhận đặt cọc phòng khách sạn, thu học phí khóa học hoặc gửi hóa đơn dịch vụ cá nhân.',
      },
      {
        heading: 'Khách bấm vào là thấy ngay mã VietQR đúng số tiền',
        body: 'Không phải gửi tin nhắn dài chứa số tài khoản, tên ngân hàng và nhắc khách ghi đúng nội dung. Mọi thông tin đã nằm gọn trong một liên kết.',
      },
      {
        heading: 'Tùy biến theo tên cửa hàng và từng mã đơn',
        body: 'Mỗi liên kết hiển thị thương hiệu riêng, mô tả dịch vụ rõ ràng và có thể tra cứu theo đúng mã tham chiếu đã phát hành.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Thử tạo mẫu trên Studio',
    ctaTo: '/vietqr',
  },
  {
    slug: 'standee-qr',
    name: 'Màn hình và bảng mã QR',
    category: 'counter',
    eyebrow: 'Hiển thị mã QR tại quầy',
    headline: 'Bảng mã QR sắc nét đặt ngay tầm mắt khách hàng',
    lead: 'Thiết kế standee để bàn và màn hình phụ hiển thị mã VietQR tĩnh hoặc động rõ ràng logo ngân hàng, tên tài khoản và độ tương phản cao chống lóa.',
    photo: 'art-v5-phone-brown',
    photoAlt: 'Thiết kế hiển thị mã QR sắc nét cho quầy thu ngân',
    secondaryPhoto: 'ui-cafe-qr',
    secondaryAlt: 'Thẻ mã VietQR chuẩn gọn rõ logo ngân hàng',
    gallery: [
      { photo: 'photo-pos-counter-receipt', alt: 'Màn hình phụ quay về phía khách tại quầy thu ngân cà phê', label: 'Màn hình phụ đổi mã tự động' },
      { photo: 'photo-boutique', alt: 'Quầy boutique thời trang tối giản phù hợp standee QR', label: 'Gọn đẹp trên quầy boutique' },
      { photo: 'photo-saigon-cafe', alt: 'Không gian quán cà phê Việt Nam đặt bảng mã QR rõ nét', label: 'Chống lóa trong mọi ánh sáng' },
      { photo: 'ui-cafe-qr', alt: 'Mẫu thẻ mã VietQR chuẩn logo ngân hàng từ KiPay', label: 'Đúng chuẩn VietQR công khai' },
    ],
    sections: [
      {
        heading: 'Hiển thị đầy đủ thông tin nhận tiền để khách yên tâm',
        body: 'Bố cục theo chuẩn công khai VietQR đặt logo ngân hàng, mã QR lớn, tên chủ tài khoản và số tài khoản rõ nét ngay tại quầy.',
      },
      {
        heading: 'Dễ dàng chọn bố cục in ấn phù hợp từng không gian',
        body: 'Hỗ trợ 4 mẫu chuẩn từ VietQR Studio gồm đầy đủ, gọn, chỉ mã QR và bản in tối ưu cho mica để bàn hoặc khung gỗ quán cà phê.',
      },
      {
        heading: 'Màn hình phụ tự đổi mã theo từng đơn mới',
        body: 'Khi kết nối cùng phần mềm POS, màn hình nhỏ quay về phía khách sẽ tự cập nhật mã QR động khớp đúng đơn đang tính tiền.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Tạo bản in VietQR ngay',
    ctaTo: '/vietqr',
  },
  {
    slug: 'hoa-don-dien-tu',
    name: 'Hóa đơn điện tử',
    category: 'software',
    eyebrow: 'Chứng từ gắn liền giao dịch',
    headline: 'Gắn dữ liệu hóa đơn rõ ràng với từng khoản thu đã xác nhận',
    lead: 'Liên kết trực tiếp thông tin đơn hàng, số tiền, mã tham chiếu ngân hàng và biên nhận điện tử để giảm nhập liệu lặp lại cho đội ngũ bán hàng và kế toán.',
    photo: 'photo-accounting-desk',
    photoAlt: 'Sổ sách chứng từ và máy tính bỏ túi phục vụ quản lý hóa đơn điện tử',
    secondaryPhoto: 'ui-ecommerce',
    secondaryAlt: 'Trang xác nhận thanh toán đơn hàng Kiyo Mart',
    gallery: [
      { photo: 'photo-pos-counter-menu', alt: 'Màn hình tính tiền hiển thị tổng tạm tính và thuế VAT rõ ràng', label: 'Tính sẵn thuế và tổng đơn' },
      { photo: 'ui-ecommerce', alt: 'Trang biên nhận điện tử sau khi thanh toán thành công', label: 'Biên nhận điện tử rõ mã' },
      { photo: 'photo-studio-desk', alt: 'Bàn làm việc quản lý hóa đơn điện tử và đối soát theo ca', label: 'Theo dõi tập trung theo ca' },
      { photo: 'photo-office', alt: 'Nhân viên kế toán đối chiếu danh sách hóa đơn điện tử', label: 'Lưu trữ có cấu trúc theo kỳ' },
    ],
    sections: [
      {
        heading: 'Đồng bộ từ thông tin đơn hàng đã thanh toán',
        body: 'Tên hàng hóa, số tiền thanh toán và mã giao dịch được kế thừa thống nhất thay vì kế toán phải gõ lại từng dòng từ sao kê.',
      },
      {
        heading: 'Gửi biên nhận điện tử nhanh sau khi chốt đơn',
        body: 'Khách hàng có thể in biên nhận hoặc lưu mã tham chiếu ngay trên trang hoàn tất giao dịch để tiện tra cứu khi cần hỗ trợ.',
      },
      {
        heading: 'Lưu trữ có cấu trúc theo kỳ báo cáo',
        body: 'Mỗi chứng từ giữ liên kết hai chiều với mã giao dịch ngân hàng, giúp đối chiếu nhanh khi cần kiểm tra lại lịch sử bán hàng.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Xem phần mềm kế toán',
    ctaTo: '/san-pham/phan-mem-ke-toan',
  },
  {
    slug: 'vietqr',
    name: 'Chuẩn VietQR EMVCo',
    category: 'gateway',
    eyebrow: 'Tiêu chuẩn mã QR quốc gia',
    headline: 'Một mã QR thống nhất cho ứng dụng ngân hàng tại Việt Nam.',
    lead: 'VietQR tuân theo tiêu chuẩn EMVCo toàn cầu do NAPAS triển khai, mã hóa trực tiếp mã BIN ngân hàng, số tài khoản, số tiền và nội dung chuyển khoản.',
    photo: 'art-v5-phone-sunlit',
    photoAlt: 'Tay cầm điện thoại hiển thị mã VietQR KiPay',
    secondaryPhoto: 'photo-checkout-smile',
    secondaryAlt: 'Thanh toán QR tại quầy',
    gallery: [
      { photo: 'art-studio-phone-vietqr', alt: 'Cận cảnh điện thoại hiển thị mã VietQR rõ nét trong studio', label: 'Độ tương phản dễ quét' },
      { photo: 'art-v5-phone-dark', alt: 'Hiển thị màn hình thanh toán VietQR trên nền tối', label: 'Rõ nét trên mọi màn hình' },
      { photo: 'photo-checkout-smile', alt: 'Khách hàng thanh toán thuận tiện tại quầy thu ngân', label: 'Thao tác quen thuộc hàng ngày' },
      { photo: 'ui-cafe-mobile', alt: 'Giao diện VietQR động trên thiết bị di động', label: 'Tự điền sẵn số tiền' },
    ],
    sections: [
      {
        heading: 'Cấu trúc dữ liệu chứa trong mã VietQR',
        body: 'Một mã VietQR tiêu chuẩn mang mã định danh 6 chữ số (BIN) của ngân hàng nhận, số tài khoản hoặc số thẻ, loại dịch vụ chuyển nhanh 247, số tiền (tùy chọn với QR động) và nội dung giao dịch.',
      },
      {
        heading: 'Phân biệt VietQR tĩnh và VietQR động',
        body: 'QR tĩnh chỉ chứa ngân hàng và số tài khoản để khách tự nhập số tiền. QR động nhúng sẵn số tiền và mã đơn hàng cụ thể cho từng giao dịch, giúp hạn chế tối đa sai sót khi đối soát.',
      },
      {
        heading: 'Tạo thử trực tiếp theo chuẩn công khai',
        body: 'Bạn có thể thử sinh ảnh VietQR động với 78 ngân hàng thực tế ngay tại VietQR Studio mà không cần đăng nhập hay cung cấp dữ liệu thật.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Mở VietQR Studio',
    ctaTo: '/vietqr',
  },
  {
    slug: 'chuyen-khoan-napas-247',
    name: 'Chuyển khoản nhanh NAPAS 247',
    category: 'gateway',
    eyebrow: 'Thanh toán trực tiếp A2A',
    headline: 'Chuyển khoản liên ngân hàng trực tiếp, không qua ví trung gian.',
    lead: 'Hệ thống chuyển mạch NAPAS 247 cho phép tiền đi thẳng từ tài khoản ngân hàng người mua sang tài khoản người bán 24/7.',
    photo: 'photo-arch-glass',
    photoAlt: 'Kiến trúc tòa nhà tài chính hiện đại',
    secondaryPhoto: 'photo-saigon-skyline',
    secondaryAlt: 'Hoàng hôn trung tâm tài chính Sài Gòn',
    gallery: [
      { photo: 'photo-saigon-skyline', alt: 'Trung tâm tài chính thành phố Hồ Chí Minh lúc hoàng hôn', label: 'Hạ tầng chuyển mạch liên ngân hàng' },
      { photo: 'art-saigon-bluehour', alt: 'Thành phố Hồ Chí Minh lên đèn biểu trưng giao dịch 24/7', label: 'Hoạt động liên tục 24/7' },
      { photo: 'photo-pos-retail', alt: 'Thanh toán di động nhanh trực tiếp vào tài khoản cửa hàng', label: 'Không qua ví trung gian' },
      { photo: 'photo-team', alt: 'Đội ngũ vận hành kinh doanh kiểm tra thanh toán minh bạch', label: 'Đối chiếu rõ theo mã BIN' },
    ],
    sections: [
      {
        heading: 'Dòng tiền trực tiếp giữa hai tài khoản',
        body: 'Khác với mô hình ví điện tử trung gian giữ tiền hộ, chuyển khoản nhanh NAPAS 247 ghi có trực tiếp vào tài khoản ngân hàng của người thụ hưởng.',
      },
      {
        heading: 'Độ phủ rộng trên hệ thống ngân hàng Việt Nam',
        body: 'Danh bạ công khai VietQR hiện liệt kê 78 ngân hàng và tổ chức thanh toán tại Việt Nam kèm mã BIN và mã SWIFT để tra cứu chính xác.',
      },
      {
        heading: 'Hoạt động liên tục ngoài giờ hành chính',
        body: 'Phù hợp cho bán lẻ buổi tối, nhà hàng cuối tuần và website thương mại điện tử nhận đơn suốt ngày đêm.',
      },
    ],
    evidenceId: 'EV-003',
    ctaLabel: 'Tra cứu 78 ngân hàng',
    ctaTo: '/ngan-hang',
  },
  {
    slug: 'qr-tai-quay',
    name: 'Thanh toán QR tại quầy',
    category: 'counter',
    eyebrow: 'Bán hàng trực tiếp',
    headline: 'Đặt mã QR đúng tầm mắt, gọn gàng không gian quầy thu ngân.',
    lead: 'Cách bố trí mã VietQR cho quán cà phê, nhà hàng và cửa hàng bán lẻ để khách quét nhanh ngay khi tính tiền.',
    photo: 'art-v5-cafe-human-kipay',
    photoAlt: 'Quầy cà phê cùng màn hình thanh toán KiPay',
    secondaryPhoto: 'photo-saigon-cafe',
    secondaryAlt: 'Quán cà phê Sài Gòn buổi tối',
    gallery: [
      { photo: 'photo-pos-cafe-card', alt: 'Quầy cà phê bánh ngọt tích hợp màn hình thanh toán đôi', label: 'Bố trí quầy gọn gàng' },
      { photo: 'photo-pos-tablet-barista', alt: 'Nhân viên pha chế nhận đơn trên máy tính bảng tại quầy', label: 'Pha chế không gián đoạn' },
      { photo: 'photo-barista-pour', alt: 'Không gian pha chế tập trung phục vụ khách hàng', label: 'Giảm thời gian chờ' },
      { photo: 'photo-cafe-warm', alt: 'Không gian quán cà phê ấm cúng thu hút khách trẻ', label: 'Giữ thẩm mỹ không gian' },
    ],
    sections: [
      {
        heading: 'Hiển thị rõ tên tài khoản và ngân hàng nhận',
        body: 'Sử dụng mẫu hiển thị có logo ngân hàng và tên chủ tài khoản giúp khách hàng yên tâm kiểm tra trước khi bấm xác nhận trên ứng dụng ngân hàng.',
      },
      {
        heading: 'Gợi ý sử dụng mẫu bản in hoặc màn hình phụ',
        body: 'VietQR Studio cung cấp cả mẫu compact2 (hiển thị đầy đủ), compact (gọn), qr_only (chỉ mã QR) và print (tối ưu in standee đặt quầy).',
      },
      {
        heading: 'Đặt quy ước mã cửa hàng cho nhiều điểm bán',
        body: 'Với chuỗi từ hai điểm bán trở lên, thêm tiền tố chi nhánh vào nội dung chuyển khoản giúp tách sổ thu theo từng quầy rõ ràng.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Tạo mẫu QR đặt quầy',
    ctaTo: '/vietqr',
  },
  {
    slug: 'qr-truc-tuyen',
    name: 'Thanh toán QR trực tuyến',
    category: 'gateway',
    eyebrow: 'Bán hàng trực tuyến',
    headline: 'Đưa trải nghiệm quét mã ngân hàng lên trang đặt hàng.',
    lead: 'Hướng dẫn bố trí ảnh VietQR động trên bước thanh toán website để khách chuyển đúng mã đơn và đúng số tiền.',
    photo: 'art-v5-ecommerce-kipay',
    photoAlt: 'Kho xử lý đơn hàng trực tuyến cùng màn hình thanh toán KiPay',
    secondaryPhoto: 'photo-code-laptop',
    secondaryAlt: 'Giao diện lập trình trang thanh toán',
    gallery: [
      { photo: 'photo-code-laptop', alt: 'Lập trình viên tích hợp ảnh VietQR động vào trang checkout', label: 'Nhúng nhanh qua URL chuẩn' },
      { photo: 'photo-packaging', alt: 'Kho hàng đóng gói nhanh sau khi đơn được xác nhận thanh toán', label: 'Khớp đúng mã đơn hàng' },
      { photo: 'ui-ecommerce', alt: 'Trang hoàn tất đơn hàng trực tuyến hiển thị rõ mã QR', label: 'Gọn đẹp trên web' },
      { photo: 'ui-restaurant-mobile', alt: 'Hiển thị mã QR động rõ nét trên trình duyệt điện thoại', label: 'Dễ quét trên di động' },
    ],
    sections: [
      {
        heading: 'Nhúng ảnh nhanh qua chuẩn Quick Link',
        body: 'Thay vì yêu cầu người mua sao chép từng dòng số tài khoản, số tiền và mã đơn, trang thanh toán chỉ cần hiển thị trực tiếp ảnh mã VietQR động.',
      },
      {
        heading: 'Giữ nguyên bố cục thanh toán gọn trên di động',
        body: 'Trên điện thoại, người dùng có thể tải ảnh mã QR hoặc sao chép nhanh mã đơn hàng ngay cạnh mã QR để mở ứng dụng ngân hàng quét từ thư viện ảnh.',
      },
      {
        heading: 'Tham chiếu định dạng URL chuẩn mở',
        body: 'Xem chi tiết từng tham số BIN, template, amount, addInfo và accountName trong trang Tài liệu kỹ thuật.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Xem tài liệu tích hợp',
    ctaTo: '/tai-lieu',
  },
  {
    slug: 'webhook-doi-soat',
    name: 'Webhook thanh toán',
    category: 'software',
    eyebrow: 'Dành cho kỹ sư phần mềm',
    headline: 'Nguyên lý nhận sự kiện giao dịch an toàn và chống trùng lặp.',
    lead: 'Tài liệu trình bày các nguyên tắc nền tảng khi thiết kế endpoint nhận thông báo chuyển khoản: xác thực chữ ký HMAC-SHA256 và đảm bảo idempotency.',
    photo: 'art-v5-api-diagonal',
    photoAlt: 'Màn hình API kết nối và bảng quản lý giao dịch KiPay',
    secondaryPhoto: 'photo-team',
    secondaryAlt: 'Nhóm kỹ sư phần mềm làm việc',
    gallery: [
      { photo: 'ui-api', alt: 'Giao diện cấu hình kết nối API và Webhook của KiPay', label: 'Cấu hình endpoint rõ ràng' },
      { photo: 'photo-code-laptop', alt: 'Viết mã xác thực chữ ký HMAC-SHA256 trên máy tính', label: 'So sánh constant-time' },
      { photo: 'photo-team', alt: 'Đội ngũ kỹ thuật thảo luận kiến trúc xử lý idempotency', label: 'Chống xử lý trùng lặp' },
      { photo: 'ui-dashboard', alt: 'Màn hình tổng hợp giao dịch sau khi Webhook đối soát', label: 'Theo dõi trạng thái tức thì' },
    ],
    sections: [
      {
        heading: 'Xác thực chữ ký mật mã học HMAC-SHA256',
        body: 'Mọi yêu cầu Webhook gửi về máy chủ cần được kiểm tra chữ ký trên raw body bằng so sánh constant-time trước khi phân tích JSON và cập nhật trạng thái đơn.',
      },
      {
        heading: 'Thiết kế xử lý Idempotent (chống ghi nhận hai lần)',
        body: 'Lưu mã giao dịch duy nhất của ngân hàng với ràng buộc UNIQUE trong cơ sở dữ liệu để kể cả khi Webhook được gửi lại nhiều lần, đơn hàng cũng chỉ được kích hoạt đúng một lần.',
      },
      {
        heading: 'Phản hồi HTTP nhanh và xử lý nền',
        body: 'Ghi nhận sự kiện vào hàng đợi và trả về mã 200 sớm thay vì chờ các tác vụ nặng như gửi email hay tạo hóa đơn hoàn tất.',
      },
    ],
    evidenceId: 'EV-004',
    ctaLabel: 'Xem mã xác thực HMAC',
    ctaTo: '/tai-lieu/kiem-tra-chu-ky-webhook',
  },
  {
    slug: 'quan-ly-dong-tien',
    name: 'Quản lý dòng tiền',
    category: 'software',
    eyebrow: 'Quy trình vận hành',
    headline: 'Đặt cú pháp chuyển khoản mạch lạc ngay từ đầu.',
    lead: 'Một quy ước mã đơn hàng tốt giúp cả người mua, nhân viên thu ngân lẫn hệ thống đối soát đọc hiểu dễ dàng không nhầm lẫn.',
    photo: 'art-v5-diagonal-checkout',
    photoAlt: 'Trang chọn phương thức và mã QR KiPay',
    secondaryPhoto: 'photo-studio-desk',
    secondaryAlt: 'Không gian làm việc vận hành gọn gàng',
    gallery: [
      { photo: 'photo-supermarket', alt: 'Cửa hàng bán lẻ nhiều quầy cần phân tách doanh thu theo chi nhánh', label: 'Tách bạch theo chi nhánh' },
      { photo: 'photo-accounting-desk', alt: 'Kiểm tra sổ thu chi theo ngày để đảm bảo dòng tiền minh bạch', label: 'Rõ ràng từng khoản thu' },
      { photo: 'photo-pos-tablet-menu', alt: 'Nhân viên bán hàng chốt đơn kèm mã định danh cố định', label: 'Đồng nhất từ lúc gọi món' },
      { photo: 'ui-dashboard', alt: 'Bảng tổng quan theo dõi dòng tiền các tài khoản trên KiPay', label: 'Nhìn gọn trên một bảng' },
    ],
    sections: [
      {
        heading: 'Ưu tiên chữ không dấu, viết hoa, ngắn gọn',
        body: 'Các hệ thống ngân hàng có thể giới hạn độ dài hoặc loại bỏ ký tự đặc biệt trong nội dung chuyển khoản. Dùng cấu trúc ngắn như KP8842 giúp giữ nguyên vẹn mã đơn qua mọi ngân hàng.',
      },
      {
        heading: 'Tránh các ký tự dễ nhầm khi nhìn bằng mắt',
        body: 'Tách rõ tiền tố cố định (ví dụ mã cửa hàng) và mã đơn số để nhân viên lẫn bộ lọc đều nhận diện chính xác dù ngân hàng tự chèn thêm mã tham chiếu.',
      },
      {
        heading: 'Gắn đúng nguồn tài liệu công khai',
        body: 'Thử ngay cách hiển thị nội dung chuyển khoản trên mã VietQR thực tế trong VietQR Studio.',
      },
    ],
    evidenceId: 'EV-002',
    ctaLabel: 'Thử cú pháp trong Studio',
    ctaTo: '/vietqr',
  },
];

export interface KnowledgeArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  photo: PhotoId;
  photoAlt: string;
  readTime: string;
  sources: { label: string; url: string }[];
  paragraphs: { heading: string; content: string }[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'chuan-vietqr-emvco-la-gi',
    category: 'Tiêu chuẩn',
    title: 'Chuẩn VietQR theo EMVCo hoạt động như thế nào?',
    summary: 'Giải thích ngắn gọn cấu trúc mã QR thanh toán liên ngân hàng tại Việt Nam và lý do hầu hết ứng dụng ngân hàng đều đọc chung được một mã.',
    photo: 'photo-cafe-laptop',
    photoAlt: 'Thanh toán VietQR trong không gian quán cà phê',
    readTime: '3 phút đọc',
    sources: [
      { label: 'VietQR.io', url: 'https://www.vietqr.io/' },
      { label: 'Danh bạ 78 ngân hàng VietQR', url: 'https://api.vietqr.io/v2/banks' },
    ],
    paragraphs: [
      {
        heading: 'Một chuẩn chung thay vì mỗi ngân hàng một mã riêng',
        content: 'Trước khi có VietQR, mỗi ngân hàng hoặc ví điện tử thường dùng định dạng QR riêng lẻ. Chuẩn VietQR tuân thủ đặc tả EMVCo QR Code Specification giúp mọi ứng dụng ngân hàng tham gia mạng lưới NAPAS 247 đều đọc hiểu cùng một cấu trúc dữ liệu.',
      },
      {
        heading: 'Các trường thông tin chính trong chuỗi QR',
        content: 'Chuỗi dữ liệu tuân theo dạng Tag-Length-Value (TLV), trong đó chứa mã đơn vị thanh toán NAPAS, mã BIN 6 chữ số của ngân hàng thụ hưởng, số tài khoản, mã tiền tệ VND (704), số tiền giao dịch (nếu là QR động), nội dung chuyển khoản và mã kiểm tra toàn vẹn CRC16 ở cuối chuỗi.',
      },
      {
        heading: 'Giá trị thực tế với cửa hàng và website',
        content: 'Nhờ mã kiểm tra CRC16 và việc điền sẵn thông tin, khách hàng chỉ cần mở camera ứng dụng ngân hàng quét mã là kiểm tra được ngay tên chủ tài khoản, số tiền và nội dung trước khi xác nhận.',
      },
    ],
  },
  {
    slug: 'napas-247-chuyen-khoan-truc-tiep',
    category: 'Hạ tầng',
    title: 'Thanh toán trực tiếp A2A qua NAPAS 247 khác gì ví trung gian?',
    summary: 'So sánh bản chất luồng tiền giữa chuyển khoản trực tiếp từ tài khoản sang tài khoản và mô hình đi qua ví trung gian.',
    photo: 'photo-arch-glass',
    photoAlt: 'Tháp tài chính ngân hàng',
    readTime: '3 phút đọc',
    sources: [
      { label: 'VietQR.io', url: 'https://www.vietqr.io/' },
      { label: 'API Ngân hàng công khai', url: 'https://api.vietqr.io/v2/banks' },
    ],
    paragraphs: [
      {
        heading: 'Dòng tiền đi thẳng giữa hai tài khoản ngân hàng',
        content: 'Trong mô hình Account-to-Account (A2A) qua NAPAS 247, tiền rời tài khoản ngân hàng của người mua và ghi có trực tiếp vào tài khoản ngân hàng của người bán mà không dừng lại ở tài khoản ví trung gian.',
      },
      {
        heading: 'Chủ động thanh khoản cho hộ kinh doanh và doanh nghiệp',
        content: 'Do tiền vào thẳng tài khoản ngân hàng, chủ cửa hàng không phải thực hiện thêm thao tác rút tiền từ ví về ngân hàng hay chờ chu kỳ đối soát nhiều ngày.',
      },
      {
        heading: 'Trải nghiệm quen thuộc với người dùng Việt',
        content: 'Người mua không cần cài thêm ứng dụng mới hay nạp tiền vào ví — chỉ cần dùng đúng ứng dụng Mobile Banking mà họ đã sử dụng hàng ngày.',
      },
    ],
  },
  {
    slug: 'ma-bin-ngan-hang-viet-nam',
    category: 'Dữ liệu chuẩn',
    title: 'Mã BIN 6 chữ số và mã SWIFT của ngân hàng Việt Nam dùng để làm gì?',
    summary: 'Cách phân biệt mã BIN (Bank Identification Number), mã viết tắt ngân hàng và mã SWIFT khi tạo ảnh VietQR.',
    photo: 'photo-saigon-skyline',
    photoAlt: 'Trung tâm thành phố Hồ Chí Minh lúc hoàng hôn',
    readTime: '2 phút đọc',
    sources: [{ label: 'api.vietqr.io/v2/banks', url: 'https://api.vietqr.io/v2/banks' }],
    paragraphs: [
      {
        heading: 'Mã BIN — định danh bắt buộc khi sinh mã VietQR',
        content: 'Mã BIN là dãy 6 chữ số (thường bắt đầu bằng 9704...) do Ngân hàng Nhà nước cấp cho từng tổ chức phát hành thẻ/tài khoản tại Việt Nam. Ví dụ: Vietcombank là 970436, MB là 970422, ACB là 970416, BIDV là 970418.',
      },
      {
        heading: 'Mã SWIFT / BIC cho giao dịch quốc tế',
        content: 'Mã SWIFT gồm 8 hoặc 11 ký tự (ví dụ BFTVVNVX của Vietcombank) dùng để định danh ngân hàng trong hệ thống thanh toán quốc tế, không thay thế mã BIN trong VietQR nội địa.',
      },
      {
        heading: 'Tra cứu nhanh toàn bộ 78 tổ chức',
        content: 'Bạn có thể tra cứu theo tên, mã viết tắt, mã BIN hoặc SWIFT ngay tại trang Danh bạ 78 ngân hàng của KiPay.',
      },
    ],
  },
  {
    slug: 'bao-mat-webhook-hmac-sha256',
    category: 'Kỹ thuật',
    title: 'Nguyên tắc xác thực chữ ký Webhook bằng HMAC-SHA256',
    summary: 'Vì sao phải băm trên raw body, dùng so sánh constant-time và lưu idempotency key khi xử lý thông báo thanh toán.',
    photo: 'photo-code-laptop',
    photoAlt: 'Lập trình bảo mật máy chủ backend',
    readTime: '4 phút đọc',
    sources: [{ label: 'RFC 2104 — HMAC Specification', url: 'https://datatracker.ietf.org/doc/html/rfc2104' }],
    paragraphs: [
      {
        heading: 'Luôn tính HMAC trên chuỗi raw body gốc',
        content: 'Nếu parse JSON rồi stringify lại mới tính chữ ký, thứ tự khóa hoặc khoảng trắng có thể thay đổi khiến chữ ký hợp lệ bị từ chối. Hãy lấy nguyên buffer dữ liệu HTTP trước khi giải mã JSON.',
      },
      {
        heading: 'Sử dụng hàm so sánh constant-time',
        content: 'Thay vì toán tử === thông thường dễ bị rò rỉ thời gian so sánh từng byte (timing attack), hãy dùng crypto.timingSafeEqual (Node.js), hash_equals (PHP), hmac.compare_digest (Python) hoặc hmac.Equal (Go).',
      },
      {
        heading: 'Chống xử lý trùng lặp bằng khóa giao dịch duy nhất',
        content: 'Mạng internet luôn có thể gửi lại cùng một gói tin khi timeout. Lưu mã tham chiếu giao dịch với ràng buộc UNIQUE giúp đảm bảo mỗi giao dịch chỉ được hạch toán đúng một lần.',
      },
    ],
  },
];

export const FAQ_LIST = [
  {
    q: 'KiPay hiện tại là trang web gì?',
    a: 'Phiên bản hiện tại tại kipay.vn là website giới thiệu giao diện thương hiệu KiPay và bộ công cụ tham chiếu chuẩn VietQR / NAPAS 247 công khai. Website không vận hành lõi thanh toán, không giữ tiền và không thu thập tài khoản ngân hàng thật của người dùng.',
  },
  {
    q: 'Danh sách 78 ngân hàng và logo trên KiPay lấy từ đâu?',
    a: 'Toàn bộ tên, mã BIN, mã SWIFT và 78 tệp logo ngân hàng được tải trực tiếp từ danh bạ công khai https://api.vietqr.io/v2/banks. Việc hiển thị danh bạ chuẩn không đồng nghĩa KiPay tự nhận là đối tác chính thức của từng ngân hàng.',
  },
  {
    q: 'Mã QR tạo trong VietQR Studio có dùng chuẩn thật không?',
    a: 'Có. Ảnh mã QR được tạo trực tiếp từ dịch vụ chuẩn công khai https://img.vietqr.io theo định dạng EMVCo / NAPAS 247 với mã BIN thật của từng ngân hàng. Mặc định công cụ điền số tài khoản minh họa 0000000000 để đảm bảo an toàn.',
  },
  {
    q: 'Tại sao trang web không hiển thị bảng giá hay số lượng khách hàng?',
    a: 'KiPay tuân thủ nguyên tắc minh bạch dữ liệu: mọi con số không có bằng chứng xác thực (như bảng giá chưa phê duyệt, số lượng khách hàng, tỷ lệ uptime hay chứng chỉ bảo mật) đều không được tự bịa ra để đưa lên website.',
  },
  {
    q: 'Tôi có thể xem mã nguồn và gửi góp ý ở đâu?',
    a: 'Toàn bộ mã nguồn trang giới thiệu được công khai tại https://github.com/kiyogo/kipay. Bạn có thể mở GitHub Issue trực tiếp từ trang Liên hệ.',
  },
];

export interface SearchableRoute {
  path: string;
  title: string;
  group: string;
  description: string;
}

export const ALL_STATIC_ROUTES: SearchableRoute[] = [
  { path: '/', title: 'Trang chủ', group: 'Tổng quan', description: 'Giới thiệu KiPay — Thanh toán VietQR chuẩn NAPAS 247.' },
  { path: '/san-pham', title: 'Tổng quan sản phẩm', group: 'Sản phẩm', description: 'Tổng quan chuẩn VietQR, chuyển khoản NAPAS 247 và kiến trúc đối soát.' },
  { path: '/vietqr', title: 'VietQR Studio', group: 'Sản phẩm', description: 'Tạo và xem trước mã VietQR thật với 78 ngân hàng và 4 bối cảnh.' },
  ...PRODUCT_PAGES.map((p) => ({
    path: `/san-pham/${p.slug}`,
    title: p.name,
    group: 'Sản phẩm',
    description: p.lead,
  })),
  { path: '/cach-hoat-dong', title: 'Cách hoạt động', group: 'Tổng quan', description: 'Quy trình thanh toán trực tiếp Account-to-Account qua NAPAS 247.' },
  { path: '/giai-phap', title: 'Tổng quan giải pháp', group: 'Giải pháp', description: 'Các bối cảnh ứng dụng VietQR theo từng ngành nghề tại Việt Nam.' },
  ...INDUSTRY_PAGES.map((ind) => ({
    path: `/giai-phap/${ind.slug}`,
    title: ind.name,
    group: 'Giải pháp ngành nghề',
    description: ind.subtitle,
  })),
  { path: '/ngan-hang', title: 'Danh bạ 78 ngân hàng Việt Nam', group: 'Tích hợp', description: 'Logo chính thức, mã BIN và mã SWIFT từ api.vietqr.io/v2/banks.' },
  { path: '/tich-hop', title: 'Hệ sinh thái tích hợp', group: 'Tích hợp', description: '19 công cụ TMĐT, thông báo, ngôn ngữ lập trình và hạ tầng.' },
  { path: '/tich-hop/thuong-mai-dien-tu', title: 'Tích hợp Thương mại điện tử', group: 'Tích hợp', description: 'WooCommerce, Shopify và WordPress với chuẩn Quick Link VietQR.' },
  { path: '/tich-hop/thong-bao-tu-dong', title: 'Tích hợp Thông báo', group: 'Tích hợp', description: 'Telegram, Discord, Google Sheets và n8n.' },
  { path: '/tich-hop/cong-nghe-backend', title: 'Tích hợp Backend', group: 'Tích hợp', description: 'Node.js, PHP, Laravel, Python, FastAPI và Go.' },
  { path: '/tai-lieu', title: 'Tài liệu kỹ thuật', group: 'Nhà phát triển', description: 'Đặc tả URL img.vietqr.io, JSON danh bạ ngân hàng và chuẩn HMAC-SHA256.' },
  { path: '/tai-lieu/ma-bin-ngan-hang', title: 'Hướng dẫn mã BIN', group: 'Nhà phát triển', description: 'Cấu trúc mã BIN 6 chữ số của NHNN / NAPAS.' },
  { path: '/tai-lieu/kiem-tra-chu-ky-webhook', title: 'Kiểm tra chữ ký Webhook HMAC-SHA256', group: 'Nhà phát triển', description: 'Mẫu mã nguồn chuẩn xác thực chữ ký theo thời gian hằng số.' },
  { path: '/kien-thuc', title: 'Kiến thức thanh toán VietQR', group: 'Tài nguyên', description: 'Các bài viết nền tảng có dẫn nguồn công khai về VietQR và NAPAS 247.' },
  ...KNOWLEDGE_ARTICLES.map((a) => ({
    path: `/kien-thuc/${a.slug}`,
    title: a.title,
    group: 'Kiến thức',
    description: a.summary,
  })),
  { path: '/hoi-dap', title: 'Câu hỏi thường gặp', group: 'Tài nguyên', description: 'Giải đáp minh bạch về chuẩn VietQR và phạm vi website KiPay.' },
  { path: '/bao-mat', title: 'An toàn dòng tiền', group: 'Doanh nghiệp', description: 'Chuyển khoản trực tiếp A2A không qua ví trung gian và mã nguồn công khai.' },
  { path: '/ve-kipay', title: 'Về KiPay', group: 'Doanh nghiệp', description: 'Bảng kiểm chứng nguồn dữ liệu, hình ảnh và logo công khai.' },
  { path: '/nhan-dien-thuong-hieu', title: 'Nhận diện thương hiệu', group: 'Doanh nghiệp', description: 'Logo KiPay, bảng màu, chữ viết và tài nguyên thương hiệu.' },
  { path: '/lien-he', title: 'Liên hệ', group: 'Doanh nghiệp', description: 'Gửi góp ý trực tiếp qua GitHub Issues của kiyogo/kipay.' },
  { path: '/tim-kiem', title: 'Tìm kiếm toàn trang', group: 'Hệ thống', description: 'Tìm kiếm trang, 78 ngân hàng theo tên/BIN/SWIFT và tài liệu.' },
  { path: '/so-do-trang', title: 'Sơ đồ website', group: 'Hệ thống', description: 'Danh mục toàn bộ các trang hiện có trên kipay.vn.' },
];
