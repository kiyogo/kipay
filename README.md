# KiPay (`kipay.vn`) — Website giới thiệu chuẩn VietQR & NAPAS 247

Website giới thiệu thương hiệu **KiPay** gồm **119 tuyến đường hoạt động thực tế** (`41` trang chuyên mục & nội dung + `78` trang tra cứu chi tiết ngân hàng `/ngan-hang/:code`), sử dụng 100% ảnh nhiếp ảnh thật ghép đa lớp, logo chính thức và dữ liệu có bằng chứng kiểm chứng công khai.

## Kiến trúc 119 tuyến đường

- **Tổng quan & Sản phẩm (9 trang)**: `/`, `/san-pham`, `/san-pham/vietqr`, `/san-pham/chuyen-khoan-napas-247`, `/san-pham/qr-tai-quay`, `/san-pham/qr-truc-tuyen`, `/san-pham/webhook-doi-soat`, `/san-pham/quan-ly-dong-tien`, `/cach-hoat-dong`, `/vietqr`
- **Giải pháp theo 10 ngành nghề — 5 kiểu Hero khác biệt (11 trang)**: `/giai-phap` và 10 trang chi tiết (`quan-ca-phe`, `nha-hang`, `cua-hang-ban-le`, `thuong-mai-dien-tu`, `thoi-trang`, `khach-san-homestay`, `giao-duc-dao-tao`, `spa-lam-dep`, `logistics-van-tai`, `phan-mem-saas`)
- **Danh bạ ngân hàng Việt Nam (79 trang)**: `/ngan-hang` và 78 trang chi tiết `/ngan-hang/:code` từ nguồn công khai `api.vietqr.io/v2/banks` kèm logo chính thức, mã BIN 6 số, mã SWIFT và xem trước VietQR mẫu
- **Tích hợp & Nhà phát triển (7 trang)**: `/tich-hop`, `/tich-hop/thuong-mai-dien-tu`, `/tich-hop/thong-bao-tu-dong`, `/tich-hop/cong-nghe-backend`, `/tai-lieu`, `/tai-lieu/ma-bin-ngan-hang`, `/tai-lieu/kiem-tra-chu-ky-webhook`
- **Kiến thức, Hỏi đáp & Minh bạch (13 trang)**: `/kien-thuc`, 4 bài viết chuyên sâu, `/hoi-dap`, `/bao-mat`, `/ve-kipay`, `/nhan-dien-thuong-hieu`, `/lien-he`, `/tim-kiem`, `/so-do-trang`, và trang 404

## Hồ sơ kiểm chứng & Nghiên cứu

- `docs/content-evidence.json` — Hồ sơ đối chiếu từng tuyên bố công bố (`EV-001`..`EV-006`)
- `docs/asset-evidence.json` — Nguồn gốc, URL và giấy phép toàn bộ ảnh thật, logo chính thức và phông chữ
- `docs/unverified-content.md` — Danh mục các nội dung chưa đủ bằng chứng đã chủ động không công bố
- `design-research/visual-analysis.md`, `design-research/design-direction.md`, `design-research/asset-sources.md` — Tài liệu phân tích 38 website fintech trong và ngoài nước

## Phát triển & Triển khai aaPanel (`kipay.vn`)

```bash
npm install
npm run dev
npm run build
```

Khi triển khai bản tĩnh `dist/` trên Nginx aaPanel tại `/www/wwwroot/kipay.vn` (`siteId: 77`), cấu hình SPA rewrite tại `/www/server/panel/vhost/rewrite/kipay.vn.conf`:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
