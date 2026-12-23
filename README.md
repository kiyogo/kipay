# KiPay — Trang giới thiệu Hạ tầng thanh toán VietQR & Open Banking (`kipay.vn`)

Trang web giới thiệu sản phẩm **KiPay** (chỉ frontend showcase, không bao gồm lõi xử lý thanh toán), thiết kế theo phong cách **Editorial Architectural Fintech** (Trắng ngà ấm `#FAF9F6`, Đen Obsidian `#0C0F14`, Cam Đỏ KiPay `#FF542E` và Xanh Ngọc Lục `#0EA66C` cho tín hiệu dòng tiền về).

## Tính năng nổi bật trên trang giới thiệu

- **Mô phỏng thanh toán VietQR & Webhook trực tiếp tại Hero**: chuyển đổi kịch bản (Đơn TMĐT, Gói SaaS Pro, Quầy F&B) và chạy thử luồng khớp đơn realtime (`Biến động số dư → Webhook HMAC-SHA256 → Thông báo Telegram/Loa`).
- **Mạng lưới 35+ ngân hàng Việt Nam**: lọc theo Open API trực tiếp, Tài khoản định danh VA, Cá nhân & HKD kèm độ trễ trung bình.
- **Bento giải pháp & Quy trình 4 bước**: bóc tách mã đơn thông minh, định tuyến dự phòng Auto-Failover, Loa Ting-Ting, Tài khoản VA và Hóa đơn điện tử.
- **Developer & AI Agent Console (Dark Obsidian)**: chuyển đổi code mẫu (`Node.js / TS`, `PHP / Laravel`, `Python / FastAPI`, `cURL REST`, `Webhook JSON`), lệnh CLI/MCP cho AI Agent và 8 tích hợp Plugin/No-Code.
- **Giải pháp theo 4 mô hình kinh doanh**, **Bảng giá minh bạch kèm máy tính ước tính tiết kiệm chi phí**, **Kiến trúc bảo mật**, **FAQ** và **Form đăng ký trải nghiệm**.

## Phát triển & Build

```bash
npm install
npm run dev      # Chạy local tại http://localhost:5173
npm run build    # Xuất static bundle vào thư mục dist/
```

## Triển khai trên aaPanel (`kipay.vn`)

Sản phẩm build ra thư mục tĩnh `dist/`, có thể phục vụ trực tiếp bằng Nginx trên aaPanel tại `/www/wwwroot/kipay.vn` mà không cần chạy tiến trình Node.js trên server.
