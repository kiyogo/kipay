# KiPay AI Image Regeneration Prompt Pack (Neutral White Balance 5500K–6500K)

> Bộ prompt chuẩn để tạo lại toàn bộ ảnh con người và sản phẩm KiPay đúng logo, tối giản và không bị ám vàng.
> Trạng thái: sẵn sàng chạy ngay khi quota `image-generator` hồi lại (`RESOURCE_EXHAUSTED` tại thời điểm `12:30` ngày `24/12/2026`, reset dự kiến sau `~1h39m`).

## Hậu tố bắt buộc gắn vào cuối MỌI prompt tạo mới

```text
Use accurate neutral white balance (5500K–6500K), natural daylight, true-to-life colors, clean pure whites, neutral grays, realistic skin tones, balanced RGB channels, natural contrast, and professional color correction. Preserve original object colors. Eliminate unwanted yellow, orange, brown, and sepia color casts. Avoid excessive warmth, golden-hour lighting, vintage filters, cinematic warm grading, and artificial yellow overlays. Keep the image clean, fresh, bright, realistic, and color-accurate without introducing a blue or cyan tint.
```

## Negative Prompt bắt buộc

```text
yellow tint, yellow cast, warm filter, orange cast, sepia, golden haze, excessive warmth, yellowish whites, muddy colors, vintage grading, oversaturated skin, artificial lighting, blue cast, cyan tint
```

## Prompt sửa ảnh đã tạo rồi (giữ nguyên 100% bố cục & khuôn mặt)

```text
Chỉ chỉnh sửa màu sắc của ảnh. Loại bỏ hoàn toàn hiện tượng ám vàng không tự nhiên, cân bằng trắng trung tính, trả màu trắng về trắng chuẩn, màu da và vật thể về màu sắc tự nhiên. Giữ nguyên 100% khuôn mặt, bố cục, chi tiết, chất liệu và hướng ánh sáng gốc. Không làm ảnh bị ám xanh, không áp dụng bộ lọc màu, không tự ý thêm hoặc xóa bất kỳ chi tiết nào.
```

## Nhận diện thương hiệu KiPay chuẩn khi đưa logo vào ảnh

- Wordmark chữ thường `kipay` (font geometric sans đậm), đi kèm biểu tượng 2 thanh song song nghiêng phải: thanh trên màu xanh dương `#1456C6`, thanh dưới màu cam `#F26522`.
- Màu nền chủ đạo sạch sẽ: trắng `#FFFFFF` hoặc xám rất nhẹ `#F7F9FC`, xanh navy `#0B1F3A` cho chữ/đối tương phản.

## Danh sách 12 ảnh con người & sản phẩm KiPay cần tạo lại

1. **`photo-vn-cafe-soundbox`**: Nhân viên pha chế trẻ Việt Nam mặc tạp dề navy tối giản đứng sau quầy cà phê sáng sủa màu trắng và gỗ sồi nhạt tại TP.HCM, đưa ly cà phê cho khách hàng Việt Nam đang quét mã QR trên loa thông báo trắng-xanh gắn logo `kipay`.
2. **`photo-real-vn-barista`**: Barista Việt Nam mỉm cười thao tác trên máy POS để bàn cảm ứng màu trắng quay về phía khách, màn hình hiển thị thực đơn cà phê gọn gàng và logo `kipay`.
3. **`photo-real-checkout-coffee`**: Thu ngân Việt Nam tại quầy trà sữa hiện đại, khách hàng đưa điện thoại quét mã VietQR động trên màn hình phụ cạnh loa thông báo `kipay`.
4. **`photo-real-pos-handover`**: Nhân viên giao đồ uống và thu ngân chốt đơn nhanh qua máy POS cầm tay `kipay` màu trắng viền xanh `#1456C6` tại quầy sạch sáng.
5. **`photo-pos-cafe-card`**: Khách hàng Việt Nam chạm thẻ ngân hàng vào máy POS để bàn gọn nhẹ bên cạnh quầy bánh ngọt tối giản, ánh sáng ban ngày trung tính.
6. **`photo-pos-tablet-menu`**: Nhân viên nhà hàng Việt Nam cầm máy tính bảng POS màu trắng nhận order ngay tại bàn ăn sáng thoáng, phông nền đơn giản.
7. **`photo-pos-counter-menu`**: Cận cảnh quầy thu ngân hiện đại với màn hình POS cảm ứng 2 mặt `kipay` hiển thị rõ mã QR và hóa đơn trên mặt bàn trắng tinh.
8. **`photo-pos-market`**: Chủ cửa hàng thực phẩm sạch Việt Nam xác nhận thanh toán không tiếp xúc trên máy POS trắng `kipay`, hậu cảnh kệ rau quả tươi sắc màu tự nhiên không ám vàng.
9. **`photo-u-bakery-pos`**: Chủ tiệm bánh trẻ Việt Nam đưa máy POS cầm tay `kipay` cho khách thanh toán ngay trước tủ kính bánh ngọt sáng rõ.
10. **`photo-checkout-smile`**: Nhân viên lễ tân spa/salon Việt Nam mỉm cười hướng dẫn khách quét bảng mã QR standee trắng viền xanh `kipay` trên bàn đá trắng.
11. **`studio-qr-soundbox`**: Ảnh studio nền trắng tinh `#FFFFFF`, loa thông báo tích hợp màn hình mã QR sắc nét, logo `kipay` 2 vạch nghiêng xanh `#1456C6` / cam `#F26522`.
12. **`studio-pos-terminal`**: Ảnh studio nền trắng tinh `#FFFFFF`, máy POS cầm tay hiện đại hiển thị mã VietQR chuẩn sạch nét, logo `kipay` nhỏ ở góc trên.
