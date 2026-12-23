# KiPay (`kipay.vn`) — Đa trang giới thiệu chuẩn VietQR & NAPAS 247

Trang web giới thiệu sản phẩm **KiPay** gồm **9 trang chuyên biệt**, sử dụng ảnh chụp thật ghép đa lớp cùng logo ngân hàng/nền tảng chính thức và 100% dữ liệu có nguồn công khai kiểm chứng được.

## Cấu trúc 9 trang

1. `/` — **Trang chủ**: Hero ảnh ghép đa lớp (ảnh thật + mã VietQR thật + logo ngân hàng thật), dải logo ngân hàng, bộ ảnh phá khung, mục lục tương tác và chân trời Sài Gòn.
2. `/giai-phap` — **Giải pháp**: Bố cục cột trái cố định + cột phải cuộn 4 tổ hợp ảnh ghép theo từng bối cảnh bán hàng (F&B Sài Gòn, TMĐT & Kho vận, Bán lẻ, Kỹ thuật).
3. `/ngan-hang` — **Danh bạ 78 ngân hàng**: Toàn bộ 78 ngân hàng & tổ chức từ `api.vietqr.io/v2/banks` kèm 78 tệp logo PNG chính thức, mã BIN và mã SWIFT.
4. `/vietqr` — **VietQR Studio**: Chọn bất kỳ ngân hàng nào trong 78 ngân hàng, chọn 4 mẫu hiển thị (`compact2`, `compact`, `qr_only`, `print`), xem mã QR thật từ `img.vietqr.io` ghép trực tiếp lên 4 bối cảnh ảnh chụp.
5. `/tich-hop` — **Hệ sinh thái tích hợp**: 19 công cụ & công nghệ với logo SVG chính thức.
6. `/tai-lieu` — **Tài liệu kỹ thuật**: Đặc tả URL `img.vietqr.io`, JSON `api.vietqr.io/v2/banks` và mẫu xác thực `HMAC-SHA256` chuẩn bằng Node.js, PHP, Python, Go.
7. `/bao-mat` — **Kiến trúc & An toàn**: Luồng thanh toán trực tiếp A2A NAPAS 247 không qua ví trung gian.
8. `/ve-kipay` — **Về KiPay & Bảng nguồn kiểm chứng**: Minh bạch mọi nguồn dữ liệu công khai sử dụng trên trang.
9. `/lien-he` — **Liên hệ & Góp ý**: Kênh trao đổi trực tiếp qua GitHub Issues của `kiyogo/kipay`.

## Phát triển & Triển khai aaPanel (`kipay.vn`)

```bash
npm install
npm run dev
npm run build
```

Khi triển khai bản tĩnh `dist/` trên Nginx aaPanel tại `/www/wwwroot/kipay.vn`, thêm quy tắc SPA fallback trong phần **URL Rewrite** của site `kipay.vn` trên aaPanel:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
