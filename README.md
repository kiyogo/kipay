# KiPay (`kipay.vn`)

Trang web giới thiệu sản phẩm **KiPay** theo phong cách tối giản, giàu hình ảnh thực tế, không lồng khung và chỉ sử dụng dữ liệu / logo có nguồn công khai kiểm chứng được.

## Dữ liệu & tài nguyên thật sử dụng trên trang

- **Logo & mã BIN/SWIFT ngân hàng Việt Nam**: tải trực tiếp từ danh bạ công khai [`api.vietqr.io/v2/banks`](https://api.vietqr.io/v2/banks) (78 ngân hàng & tổ chức, 27 logo ngân hàng lớn lưu tại `public/logos/banks/`).
- **Logo VietQR & NAPAS 247 + ảnh mã QR minh họa**: lấy theo chuẩn công khai [`img.vietqr.io`](https://img.vietqr.io).
- **Logo nền tảng & công cụ tích hợp**: SVG chính thức lưu tại `public/logos/integrations/`.
- **Ảnh chụp thực tế**: ảnh thương mại thực tế lưu tại `public/images/`.

## Chạy cục bộ & Build

```bash
npm install
npm run dev
npm run build
```

Bản build tĩnh xuất ra `dist/` để triển khai trực tiếp trên Nginx / aaPanel tại `/www/wwwroot/kipay.vn`.
