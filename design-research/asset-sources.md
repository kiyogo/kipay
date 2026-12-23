# Nguồn tài nguyên hình ảnh & biểu tượng đã xác minh (`asset-sources.md`)

Tài liệu tóm tắt nhanh nguồn tài nguyên (chi tiết kiểm chứng đầy đủ từng file xem tại `docs/asset-evidence.json`):

1. **19 ảnh chụp thương mại thực tế (Unsplash License — miễn phí sử dụng thương mại, không watermark, đã kiểm tra bằng mắt từng ảnh)**:
   - Bối cảnh Việt Nam: Hoàng hôn Sài Gòn Bitexco (`photo-saigon-skyline`), Quán Cà Phê Trứng Sài Gòn buổi tối (`photo-saigon-cafe`), Tràng An Ninh Bình (`photo-ninhbinh`).
   - Quầy thanh toán & F&B: Quầy thu ngân (`photo-checkout-smile`), Quầy cà phê sáng (`photo-cafe-laptop`), Không gian cà phê (`photo-cafe-warm`), Pha chế (`photo-barista-pour`), Nhà hàng (`photo-restaurant`).
   - Bán lẻ, Lưu trú & Dịch vụ: Cửa hàng bán lẻ (`photo-boutique`), Thời trang (`photo-fashion`), Siêu thị thực phẩm tươi (`photo-supermarket`), Khu nghỉ dưỡng (`photo-hotel`), Lớp học/đào tạo (`photo-education`).
   - TMĐT, Logistics, Kỹ thuật & Kiến trúc: Kho hàng đóng gói (`photo-packaging`), Lập trình viên (`photo-code-laptop`), Đội ngũ (`photo-team`), Văn phòng (`photo-office`), Không gian studio (`photo-studio-desk`), Tháp tài chính (`photo-arch-glass`).
   - Tất cả 19 ảnh đã được xử lý bằng **Sharp** xuất bộ ảnh responsive **AVIF + WebP (`640w`, `1280w`)** tại `public/images/opt/`.
2. **78 logo PNG ngân hàng Việt Nam chính thức**: Tải từ danh bạ công khai `https://api.vietqr.io/v2/banks` vào `public/logos/banks/`.
3. **Logo vector chính thức VietQR & NAPAS 247**: Trích xuất nguyên bản màu/tỷ lệ từ vector đầu ra chính thức của `img.vietqr.io`.
4. **19 logo SVG nền tảng & công cụ chính thức**: Tải từ danh mục thương hiệu `simpleicons.org` vào `public/logos/integrations/`.
5. **Social Open Graph Preview (`public/og-kipay.webp`, `public/og-kipay.jpg`)**: Ghép đa lớp từ ảnh thật hoàng hôn Sài Gòn + nhận diện thương hiệu KiPay bằng công cụ **Sharp**.
