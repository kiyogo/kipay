# KiPay Full-Site AI Image Regeneration Plan (Neutral White Balance 5500K–6500K)

> Theo yêu cầu người dùng: **KHÔNG lấy ảnh mạng/stock nữa — tạo lại toàn bộ ảnh trên toàn bộ website bằng AI**, nhân vật **người Việt / Đông Nam Á**, **đúng logo `kipay`** (2 vạch song song nghiêng phải: trên xanh `#1456C6`, dưới cam `#F26522`, chữ thường `kipay`), thiết bị & bối cảnh **đẹp, đơn giản, sạch sẽ, không ám vàng**.
> Trạng thái quota `image-generator`: `HTTP 429 RESOURCE_EXHAUSTED` lúc `12:30` (`24/12/2026`), reset dự kiến khoảng **`14:09`**.

## Hậu tố bắt buộc cuối MỌI prompt tạo mới

```text
Use accurate neutral white balance (5500K–6500K), natural daylight, true-to-life colors, clean pure whites, neutral grays, realistic skin tones, balanced RGB channels, natural contrast, and professional color correction. Preserve original object colors. Eliminate unwanted yellow, orange, brown, and sepia color casts. Avoid excessive warmth, golden-hour lighting, vintage filters, cinematic warm grading, and artificial yellow overlays. Keep the image clean, fresh, bright, realistic, and color-accurate without introducing a blue or cyan tint.
```

## Negative Prompt bắt buộc

```text
yellow tint, yellow cast, warm filter, orange cast, sepia, golden haze, excessive warmth, yellowish whites, muddy colors, vintage grading, oversaturated skin, artificial lighting, blue cast, cyan tint
```

## Lệnh sửa màu khi chỉnh ảnh có sẵn

```text
Chỉ chỉnh sửa màu sắc của ảnh. Loại bỏ hoàn toàn hiện tượng ám vàng không tự nhiên, cân bằng trắng trung tính, trả màu trắng về trắng chuẩn, màu da và vật thể về màu sắc tự nhiên. Giữ nguyên 100% khuôn mặt, bố cục, chi tiết, chất liệu và hướng ánh sáng gốc. Không làm ảnh bị ám xanh, không áp dụng bộ lọc màu, không tự ý thêm hoặc xóa bất kỳ chi tiết nào.
```

## Chuẩn thương hiệu KiPay bắt buộc trong mọi prompt

- Biểu tượng: **2 thanh song song nghiêng phải** (`top bar royal blue #1456C6`, `bottom bar vibrant orange #F26522`).
- Chữ thương hiệu: **`kipay`** (chữ thường, geometric sans-serif đậm, màu navy `#0B1F3A` hoặc xanh `#1456C6`).
- Không hiển thị logo đối thủ (Square, SumUp, SpotOn, VNPay, MoMo, Tingee...).
- Con người: **người Việt Nam / châu Á**, trang phục tối giản sạch sẽ, không gian sáng sủa tự nhiên.

---

## Kiểm kê toàn bộ 47 `photo-*` + 17 `art-*` cần tạo lại bằng AI (chia 3 đợt)

### Đợt 1 — Ưu tiên cao nhất: `/` Trang chủ & 3 trang thiết bị chủ lực (14 ảnh)

| Key | Vị trí chính | Nội dung AI cần tạo (người Việt/châu Á, đúng logo `kipay`) |
| --- | --- | --- |
| `art-v5-cafe-human-kipay` | `/san-pham/phan-mem-pos`, `quan-ca-phe` | Barista Việt Nam mỉm cười bấm gọi món trên **máy POS để bàn `kipay`** màu trắng màn hình 2 mặt quay về phía khách Việt Nam (mã QR rõ nét trên màn phụ), quầy cà phê sáng tối giản, **KHÔNG ghép khung UI nổi**. |
| `art-v5-restaurant-kipay` | `/san-pham/phan-mem-pos`, `nha-hang` | Thu ngân & thực khách Việt Nam tại nhà hàng hiện đại sáng sủa thanh toán qua **màn hình POS 2 mặt `kipay`** hiển thị hóa đơn VND + mã QR thật gọn gàng. |
| `art-v5-shop-kipay` | `/san-pham/phan-mem-pos`, `thoi-trang` | Chủ cửa hàng thời trang boutique Việt Nam đứng sau quầy trắng cầm **máy POS `kipay`** phục vụ khách nữ châu Á cầm túi mua sắm tối giản. |
| `photo-vn-cafe-soundbox` | `/` Hero, `loa-thong-bao` | Barista nữ Việt Nam trao ly cà phê sữa đá cho khách nam Việt Nam đang quét mã QR trên **loa thông báo QR `kipay`** trắng viền xanh `#1456C6`. |
| `photo-real-vn-barista` | `/` Hero, `loa-thong-bao` | Quầy trà sữa/cà phê Việt Nam tối giản sáng trắng, barista trẻ châu Á nghe loa báo tiền **`kipay`** đặt ngay trên mặt quầy gỗ sồi nhạt. |
| `photo-vn-hanoi-bar` | `/` Hero, `loa-thong-bao` | Góc quầy pha chế cà phê Hà Nội sạch sẽ ánh sáng ban ngày trung tính, đặt **bảng mã QR + loa `kipay`** cạnh máy pha espresso trắng. |
| `photo-saigon-cafe` | `/` Hero | Mặt tiền quán cà phê hiện đại Sài Gòn ánh sáng tự nhiên ban ngày/chiều dịu trung tính, bảng hiệu sạch sẽ gọn gàng. |
| `photo-pos-tap-orange` | `/` Hero, `may-pos` | Góc nhìn từ trên xuống bàn làm việc tối giản cam `#F26522` sạch chuẩn, bàn tay châu Á chạm thẻ không tiếp xúc vào **máy POS cầm tay trắng `kipay`**. |
| `photo-pos-tablet-barista` | `may-pos` | Barista nam Việt Nam thao tác trên **máy POS cầm tay `kipay`** tại quầy bar trắng-xanh sạch sẽ. |
| `photo-pos-billing` | `may-pos` | Cận cảnh bàn tay người Việt đưa thẻ ngân hàng chạm vào đầu đọc thẻ vuông trắng **`kipay`** trên bàn quầy tối giản. |
| `photo-pos-counter-receipt` | `may-pos` | Quầy thu ngân cửa hàng Việt Nam gọn sạch với **máy POS để bàn trắng + máy in hóa đơn nhiệt `kipay`**, khách châu Á đang chạm thẻ. |
| `photo-barista-pour` | `loa-thong-bao` | Barista Việt Nam rót latte art bên cạnh **loa thông báo QR `kipay`** đặt gọn trên quầy đá trắng. |
| `photo-cafe-warm` | `/` `Dùng đẹp cho mọi cửa hàng`, `vietqr` | Không gian quán cà phê Việt Nam hiện đại sáng trắng thoáng đãng, bàn gỗ sồi nhạt có đặt **standee QR `kipay`**. |
| `photo-restaurant` | `/` `Dùng đẹp cho mọi cửa hàng` | Nội thất nhà hàng Việt Nam tối giản hiện đại sáng sủa ban ngày, quầy lễ tân gọn gàng có **màn hình POS `kipay`**. |

### Đợt 2 — Các trang chính & `Giải pháp` (18 ảnh)

- `photo-fashion`: Cửa hàng thời trang boutique Việt Nam tối giản, khách hàng châu Á thanh toán tại quầy **POS `kipay`**.
- `photo-hotel`: Sảnh lễ tân khách sạn/resort Việt Nam hiện đại sáng trung tính có **bảng mã QR `kipay`**.
- `photo-packaging`: Nhân viên kho thương mại điện tử Việt Nam đóng gói đơn hàng cạnh **laptop màn hình `kipay`** và mã QR vận đơn.
- `photo-pos-market`: Thu ngân siêu thị mini Việt Nam quét mã QR trên **máy POS trắng `kipay`**, kệ rau củ tươi màu tự nhiên.
- `photo-u-bakery-pos`: Chủ tiệm bánh trẻ Việt Nam đưa **máy POS cầm tay `kipay`** cho khách châu Á thanh toán trước tủ bánh sáng trắng.
- `photo-u-grocery-scan`: Băng chuyền quầy thu ngân siêu thị Việt Nam hiện đại, thu ngân châu Á quét sản phẩm cạnh **màn hình QR `kipay`**.
- `photo-u-grocery-staff`: Hai quầy thu ngân cửa hàng bán lẻ tối giản với **bộ máy POS + loa `kipay`**.
- `photo-u-hotel-lobby`: Quầy lễ tân sang trọng đá trắng-đen đặt **máy POS & standee QR `kipay`**.
- `photo-u-classroom`: Học viên & nhân viên học vụ Việt Nam trao đổi đóng học phí qua mã QR **`kipay`** trên bàn sạch sáng.
- `photo-u-warehouse-worker`: Nhân viên giao nhận Việt Nam trong kho sạch gọn dùng điện thoại xác nhận đơn QR **`kipay`**.
- `photo-education`: Lớp học/trung tâm đào tạo hiện đại Việt Nam ánh sáng ban ngày trung tính.
- `photo-supermarket`: Không gian siêu thị mini sạch sáng hiện đại Việt Nam với kệ hàng gọn gàng.
- `photo-boutique`: Kệ trưng bày thời trang minimalist Việt Nam tone trắng/xám/gỗ nhạt.
- `photo-checkout-smile`: Nhân viên thu ngân Việt Nam mỉm cười phục vụ khách tại quầy lễ tân hiện đại cạnh **standee QR `kipay`**.
- `photo-pos-retail`: Khách hàng Việt Nam quét mã QR **`kipay`** tại quầy hộ kinh doanh gia đình gọn sạch.
- `photo-speaker-flatlay`: Chụp flatlay trên bàn trắng sạch gồm **loa QR `kipay`**, điện thoại và tách cà phê.
- `art-v5-ecommerce-kipay`: Nhân viên đóng gói đơn thương mại điện tử Việt Nam kiểm tra mã QR thanh toán **`kipay`** trên màn hình thật trước mặt (không dán UI lơ lửng).
- `art-v5-hotel-kipay`: Lễ tân resort Việt Nam tươi cười hướng dẫn khách châu Á quét mã đặt cọc QR **`kipay`** ngay trên quầy.

### Đợt 3 — Trang `Tích hợp`, `Lập trình viên`, `Về KiPay`, `Liên hệ`, `Cách hoạt động` & `Kiến thức` (18 ảnh)

- `art-studio-phone-vietqr`, `art-v5-phone-brown`, `art-dark-phone-vietqr`, `art-hero-iphone-vietqr`, `art-v5-phone-dark`, `art-v5-phone-sunlit`: Loạt ảnh tay cầm điện thoại hiển thị mã VietQR **`kipay`** sạch sắc nét trên nền trắng tinh / nền tối trung tính (loại bỏ hoàn toàn nền vàng/beige).
- `art-v5-diagonal-checkout`, `art-v5-hero-sepay-fan`, `art-v5-api-diagonal`: Bộ mockup đa thiết bị **`kipay`** sắc nét phối cảnh studio ánh sáng trung tính.
- `photo-accounting-desk`: Kế toán Việt Nam làm việc bên laptop sạch hiển thị bảng đối soát **`kipay`**, ánh sáng văn phòng trắng tự nhiên.
- `photo-u-team-meeting` & `photo-team` (tách thành 2 ảnh khác nhau!): Đội ngũ kỹ sư & thiết kế trẻ Việt Nam thảo luận trong văn phòng trắng sáng tối giản.
- `photo-u-dev-collab`: Product designer Việt Nam vẽ luồng thanh toán trên bảng kính trắng sạch sẽ.
- `photo-u-dev-desk`, `photo-u-dev-laptop`, `photo-u-code-screen`, `photo-code-laptop` (tách thành ảnh khác nhau!): Góc làm việc lập trình viên tối giản tone trắng-xám-xanh navy tích hợp API **`kipay`**.
- `photo-saigon-skyline`: Toàn cảnh skyline TP.HCM ánh sáng tự nhiên ban ngày trong trẻo trung tính (không ám vàng/tím).
- `photo-studio-desk`, `photo-office`, `photo-arch-glass`, `photo-cafe-laptop`, `photo-ninhbinh`: Không gian làm việc, kiến trúc tài chính kính trắng-xanh trung tính và cảnh quan du lịch Việt Nam sắc màu chân thực.

### Ghi chú 12 ảnh `studio-*` hiện có

- Đã là ảnh studio tách nền trắng sạch (`hiWarm ∈ [-3.1, +2.4]`), KHÔNG ám vàng. Sau khi xong 3 đợt trên có thể rà soát lại và tinh chỉnh logo `kipay` sắc nét hơn trên từng thiết bị nếu cần.
