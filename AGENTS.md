# AGENTS.md

Quy tắc làm việc và triển khai cho dự án **kipay** (`https://github.com/kiyogo/kipay`).

## 1. Git & Đẩy code lên GitHub

- Repository: `https://github.com/kiyogo/kipay` (nhánh chính: `main`).
- **Luôn đẩy ngay sau mỗi thay đổi hoàn chỉnh**: cứ làm xong một phần/bước logic là commit và `git push` lên GitHub ngay.
- Trong **một prompt có thể commit & push nhiều lần** — tuyệt đối không gom toàn bộ vào một cục rồi mới đẩy ở cuối.
- Viết commit message ngắn gọn, rõ ràng theo từng phần đã làm.

## 2. Nghiên cứu mã nguồn mở trước khi code

- Với những chức năng chưa quen thuộc hoặc phức tạp, **không tự viết từ con số 0**.
- Hãy tìm kiếm các dự án mã nguồn mở tương tự trên GitHub để so sánh ý tưởng, kiến trúc, thư viện và cách xử lý edge-case trước khi bắt tay vào triển khai.

## 3. Đồng bộ lên Server (aaPanel — `kipay.vn`)

- Sau mỗi lần push lên GitHub, tiếp tục **đồng bộ ngay lên server** đúng website **`kipay.vn`** được quản lý qua **aaPanel**.
- Kết nối SSH: `ssh -p 8536 kiyovn@192.168.1.224` (dùng SSH key / cấu hình local — **không bao giờ** lưu mật khẩu, token hoặc secret dạng plaintext vào repo vì repository này đang ở chế độ public).
- Đường dẫn chuẩn aaPanel trên server:
  - Webroot dự kiến: `/www/wwwroot/kipay.vn`
  - Nginx vhost aaPanel: `/www/server/panel/vhost/nginx/`
- Lưu ý khi deploy với aaPanel:
  - Đồng bộ đúng thư mục website `kipay.vn`, không chạm vào các website khác trong `/www/wwwroot/`.
  - Giữ nguyên cấu hình vhost/SSL/reverse proxy do aaPanel quản lý; chỉ sửa hoặc reload dịch vụ liên quan khi cần.
  - Đảm bảo quyền sở hữu file phù hợp với aaPanel (thường là `www:www` hoặc user chạy ứng dụng tương ứng).
  - Site `kipay.vn` đã được tạo chuẩn trong aaPanel (`siteId: 77`, webroot `/www/wwwroot/kipay.vn`, rewrite SPA tại `/www/server/panel/vhost/rewrite/kipay.vn.conf`). Khi đồng bộ chỉ cập nhật nội dung `dist/` vào `/www/wwwroot/kipay.vn` (giữ nguyên `.user.ini` / `.htaccess` / `.well-known`).

## 4. Quy trình chuẩn mỗi lần thay đổi

1. Nếu chức năng mới/chưa quen → tìm và tham khảo mã nguồn mở trên GitHub trước.
2. Code xong từng phần nhỏ và kiểm tra cục bộ.
3. Commit và `git push` lên `https://github.com/kiyogo/kipay` ngay.
4. Đồng bộ bản mới nhất lên server tại đúng website `kipay.vn` trên aaPanel (khi site đã sẵn sàng).
