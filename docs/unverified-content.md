# Nội dung chưa đủ bằng chứng — Đã chủ động loại bỏ khỏi website

Theo nguyên tắc **TUYỆT ĐỐI KHÔNG FAKE DATA** (Mục 10), các hạng mục sau đây hiện **chưa có tài liệu xác thực từ doanh nghiệp chủ quản KiPay**, nên **không được công bố** trên website `kipay.vn`:

| Hạng mục | Lý do chưa công bố | Hành động đã áp dụng |
| :--- | :--- | :--- |
| **Bảng giá & Chính sách phí (`/bang-gia`, `/chinh-sach-phi`)** | Chưa có biểu phí chính thức được phê duyệt. | Không tạo trang bảng giá hay con số phí giả lập. |
| **Số lượng khách hàng, giao dịch, GMV, Uptime, tốc độ xử lý** | Website hiện là trang giới thiệu, chưa có dữ liệu đo lường vận hành thực tế. | Xóa sạch mọi số liệu kiểu `99.99%`, `< 2s`, `10.000+ khách hàng`. |
| **Chứng nhận bảo mật (ISO/IEC 27001, PCI-DSS, SOC 2)** | Chưa có chứng chỉ được cấp cho KiPay. | Không gắn biểu tượng chứng nhận ở bất kỳ trang hay Footer nào. |
| **Giấy phép trung gian thanh toán / Hợp tác chiến lược ngân hàng** | Chưa có văn bản hợp tác/giấy phép công khai. | Ghi rõ danh bạ 78 ngân hàng là dữ liệu chuẩn công khai từ `api.vietqr.io/v2/banks`, không tự nhận là đối tác ngân hàng. |
| **Thông tin pháp nhân, MST, địa chỉ văn phòng, hotline, email CSKH** | Chưa được cung cấp chính thức trong dự án. | Không tự bịa MST, địa chỉ hay số điện thoại; kênh liên hệ duy nhất được dẫn là `github.com/kiyogo/kipay/issues`. |
| **Đánh giá khách hàng, câu chuyện khách hàng, giải thưởng, báo chí** | Chưa có case study hoặc bài báo thật về KiPay. | Không tạo trang testimonials, press hay awards giả. |
| **Trang chính sách pháp lý (Quyền riêng tư, Điều khoản, Hoàn tiền, Khiếu nại)** | Chưa có văn bản pháp lý đã được doanh nghiệp phê duyệt. | Không tự sáng tác điều khoản pháp lý; thay vào đó cung cấp trang **Về KiPay & Bảng nguồn kiểm chứng** (`/ve-kipay`). |
| **Dashboard quản trị, Đăng nhập / Đăng ký, API Key live, Trạng thái hệ thống live** | Phạm vi dự án chỉ làm website giới thiệu, không xây lõi thanh toán. | Mọi nút CTA đều dẫn tới hành động thật đang hoạt động (`VietQR Studio`, `Danh bạ 78 ngân hàng`, `Tài liệu chuẩn`, `GitHub`). |
