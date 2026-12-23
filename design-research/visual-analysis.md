# Phân tích trực quan 38 website thanh toán & fintech thực tế (Việt Nam & Quốc tế)

Tài liệu được lập sau khi trực tiếp mở, duyệt và chụp giao diện **37/38 website** bằng trình duyệt Chromium thực tế (`Playwright`, ngày `2026-12-23`, dữ liệu gốc lưu tại `design-research/research-results.json` và ảnh chụp lưu tại `design-research/references/` & `design-research/screenshots/`).

## 1. Tổng kết phạm vi nghiên cứu thực tế

- **Bắt buộc Việt Nam (7/7 PASS)**: `sepay.vn`, `pay2s.vn`, `payos.vn`, `casso.vn`, `vnpay.vn`, `zalopay.vn`, `business.momo.vn`
- **Bắt buộc Quốc tế (9/9 PASS)**: `stripe.com`, `adyen.com`, `mollie.com`, `checkout.com`, `airwallex.com`, `razorpay.com`, `hitpayapp.com`, `midtrans.com`, `xendit.co`
- **Mở rộng Việt Nam (6/6 PASS)**: `vietqr.io`, `9pay.vn`, `appotapay.com`, `baokim.vn`, `onepay.vn`, `tingee.vn`
- **Mở rộng Quốc tế (15/16 PASS, 1 BLOCKED)**: `polar.sh`, `lemonsqueezy.com`, `paddle.com`, `paystack.com`, `gocardless.com`, `truelayer.com`, `plaid.com`, `wise.com`, `squareup.com`, `klarna.com`, `dlocal.com`, `opn.ooo`, `revolut.com/business`, `mercury.com`, `brex.com` — riêng `sumup.com` trả HTTP 403 anti-bot challenge, được ghi nhận trung thực là `BLOCKED` (không vượt rào).

## 2. Phân tích cấu trúc, khoảng trắng, màu sắc và nhiếp ảnh

| Nhóm tiêu biểu | Cách dùng ảnh & sản phẩm | Màu sắc & khoảng trắng | Điểm học hỏi cho KiPay | Điểm cần tránh |
| :--- | :--- | :--- | :--- | :--- |
| **SePay & payOS (VN)** | Ghép nghiêng mã VietQR + thông báo + dải logo ngân hàng thật ngay trong Hero | Nền trắng thoáng, dễ hiểu ngay 3 giây đầu | Sự trực diện với doanh nghiệp Việt: nhìn thấy ngay VietQR & ngân hàng | Không spam băng rôn khuyến mãi hay hộp chat nổi dày đặc |
| **Pay2S & Casso (VN)** | Minh họa luồng dữ liệu, tích hợp CMS, sơ đồ xác thực | Tông xanh lá/mint lặp lại giữa nhiều đối thủ VN | Trình bày rõ quy trình kết nối ngân hàng & đối soát | Tránh trùng màu xanh lá của Pay2S/payOS/Casso và xanh dương của SePay/VNPay |
| **Mollie (Châu Âu)** | Nhiếp ảnh con người & không gian kinh doanh thật cỡ lớn tràn viền, phủ các chi tiết UI tối giản | Trắng + đá ấm (`#F6F4F1`) + mực nâu-đen (`#1D1815`) + đồng cam | **Đỉnh cao về sự sang trọng không mùi AI**: ít chữ, ảnh thật dẫn dắt cảm xúc | Không ghép khung thẻ nhỏ dày đặc trên ảnh |
| **Adyen & Checkout.com** | Ảnh chụp cận cảnh giao dịch thật chiếm toàn khung hình hoặc bao quanh typography lớn | Tương phản sâu, header cực gọn 4–5 mục, không đường viền thừa | Tạo điểm nhấn thị giác khác biệt cho từng trang (full-bleed, editorial) | Không làm nền tối dày đặc trên mọi trang |
| **Stripe & Airwallex** | Nhịp điệu thị giác thay đổi mạnh giữa các section: mảng lớn, mảng thoáng, mảng tập trung sản phẩm | Chữ hai sắc độ (đậm + xám trầm), điều hướng Mega Menu sạch và ít chữ | Cách phân tầng thông tin đa trang và Mega Menu dễ quét trong 1 giây | Không lạm dụng đồ họa 3D giả hay lưới đường kẻ dày |
| **HitPay & Xendit (ĐNÁ)** | Đặt mã QR bản địa (PayNow, QRIS, PromptPay) trực tiếp trong bối cảnh sử dụng thực tế | Mạch lạc, tập trung doanh nghiệp vừa và nhỏ ĐNÁ | Gắn liền bối cảnh Đông Nam Á / Việt Nam với trải nghiệm QR trực quan | Không dùng số liệu marketing khi chưa có bằng chứng kiểm chứng |

## 3. Quan sát điều hướng & Responsive (1920 / 1440 / 768 / 390)

- **Header hiệu quả nhất** (Mollie, Adyen, Airwallex, Stripe): chỉ giữ **4–6 mục cấp 1**, sử dụng **Mega Menu** phân nhóm rõ theo *Sản phẩm / Giải pháp / Tích hợp / Tài nguyên* thay vì rải 10 link trên một hàng.
- **Mobile 390×844 tốt nhất**: đổi hẳn tỷ lệ ảnh, đẩy tiêu đề lên gọn trong 1 màn hình đầu, menu phân cấp mở chạm dễ dàng không phụ thuộc hover, tuyệt đối không tràn ngang.
