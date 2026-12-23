# Định hướng nghệ thuật & Đánh giá 3 phương án thiết kế cho KiPay (`kipay.vn`)

## 1. Phân tích nhận diện hiện có của KiPay

- **Logo chính thức hiện có**: Khối chữ nhật bo góc mềm (`#111318`) chứa ký tự `K` hình học sắc nét và chấm điểm nhấn đỏ cam (`#E8432E`) kết hợp chữ `KiPay`.
- **Lợi thế màu sắc trên thị trường Việt Nam**:
  - Pay2S, payOS, Casso đều dùng **xanh lá / mint**.
  - SePay, VNPay, ZaloPay, Xendit đều dùng **xanh dương**.
  - → Bộ nhận diện **Trắng sứ + Đá ấm + Mực đen Obsidian + Điểm nhấn Đỏ Cam KiPay (`#E8432E`)** giúp KiPay tách biệt hoàn toàn khỏi cả 2 nhóm đối thủ trong nước.

---

## 2. Đánh giá 3 hướng nghệ thuật khác nhau

### Hướng A — "Obsidian Developer Dark" (cảm hứng Polar / Checkout.com)
- **Đặc trưng**: Nền tối chủ đạo (`#0B0D12`), chữ trắng tương phản cao, code và biểu đồ làm trung tâm.
- **Đánh giá**: Rất sắc với lập trình viên nhưng tạo khoảng cách với chủ quán cà phê, cửa hàng bán lẻ và hộ kinh doanh Việt Nam; dễ bị rơi vào lối mòn "AI dark template" nếu không kiểm soát chặt. → **Không chọn làm chủ đạo toàn site** (chỉ dùng cho vùng tương phản sâu và code block).

### Hướng B — "Playful Fintech Pastel" (cảm hứng Lemon Squeezy / Casso / Pay2S)
- **Đặc trưng**: Minh họa vector/mascot, màu pastel đậm, nhiều badge và sticker bo tròn.
- **Đánh giá**: Thân thiện nhưng dễ trùng cảm giác đại trà với các nền tảng VN hiện có, khó đạt độ sang trọng và chiều sâu thương mại kiểu Adyen/Mollie. → **Loại**.

### Hướng C — "Vietnamese Editorial Commerce" (ĐƯỢC CHỌN)
- **Đặc trưng**: Kết hợp **sự trực diện của SePay/payOS**, **nhiếp ảnh thật tinh tế của Mollie/Adyen**, **nhịp điệu biên tập của Stripe**, và **bản sắc thương mại Việt Nam**.
- **Hệ thống màu sắc & bề mặt**:
  - Nền chính: Trắng sứ thuần (`#FFFFFF`) luân phiên với Đá ấm biên tập (`#F6F4EF`) và Đen mực (`#111318`) cho điểm nhấn cao độ.
  - Màu chữ: Mực chính (`#111318`), chữ phụ có độ tương phản WCAG AA (`#4F5664` trên nền sáng — độ tương phản > 7:1).
  - Màu nhấn thương hiệu duy nhất: Đỏ Cam KiPay (`#E8432E`) dùng tiết chế cho dấu gạch chân điều hướng, chỉ mục và trạng thái tương tác — **không gradient tím xanh, không phát sáng neon**.
- **Hệ thống Typography**:
  - `Be Vietnam Pro` (tối ưu tuyệt đối dấu tiếng Việt) cho tiêu đề & nội dung, kết hợp `JetBrains Mono` chỉ cho mã BIN, SWIFT và mã kỹ thuật.
- **Triết lý hình ảnh & bố cục**:
  - Không lặp lại cấu trúc giữa các trang; mỗi nhóm trang có **archetype bố cục riêng** (Hero ghép lớp tràn mép, Full-Bleed Adyen-style cho trang ngành, Sticky Left + Scrolling Right cho Giải pháp, Editorial Index đổi ảnh khi hover, 2-cột tài liệu chuẩn dev, Lookbook dọc cho thời trang, bảng kiểm chứng sạch cho Về chúng tôi).
  - Mọi hình ảnh nhiếp ảnh là ảnh thật tối ưu sang **AVIF + WebP (`srcset`)** bằng Sharp, đặt tự nhiên không đóng khung thừa, không lồng card trong card.
  - **100% nội dung có bằng chứng** theo `docs/content-evidence.json`.
