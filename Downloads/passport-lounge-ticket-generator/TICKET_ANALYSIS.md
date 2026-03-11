# Passport Lounge Ticket Generator - Design Analysis

## Mẫu Vé Tham Khảo (Traveloka)

### Cấu Trúc Chính
1. **Header Section**
   - Logo công ty (Traveloka) - góc trên phải
   - Tiêu đề "E-ticket" + "Departure Flight"
   - Đường cong trang trí màu xanh dương

2. **Flight Information**
   - Ngày bay (Saturday, 8 February 2020)
   - Thông tin hãng hàng không (VietJet Air, VJ-828, Subclass Y)
   - Timeline chuyến bay:
     - Giờ khởi hành (01:20) + Sân bay (SGN - Tansonnhat Intl - Terminal 2)
     - Giờ hạ cánh (08:30) + Sân bay (KIX - Kansai - Terminal 1)
   - Booking ID + Airline Booking Code + Status badge

3. **Important Information Icons**
   - Present e-ticket and passport at check-in
   - Check-in at least 90 minutes before departure
   - All times shown are in local airport time

4. **Passenger Details Table**
   - Số hiệu, Tên hành khách, Tuyến đường, Tiện nghi
   - Hành lý: 20 kg

5. **Footer Section**
   - Thông tin liên hệ dịch vụ khách hàng
   - QR code
   - App download buttons
   - Các lưu ý về hủy vé

## Thiết Kế Passport Lounge

### Màu Sắc
- **Primary Color**: Màu nâu vàng (Passport Lounge branding) - thay thế xanh dương
- **Text**: Màu xám/đen cho dễ đọc
- **Accent**: Sử dụng màu nâu cho các yếu tố quan trọng

### Phần Tử Chính
1. Logo Passport Lounge (góc trên phải)
2. Đường cong trang trí (thay đổi thành màu nâu vàng)
3. Bảng thông tin vé rõ ràng
4. Thông tin hành khách
5. QR code (nếu cần)

### Thông Tin Cần Nhập
- Tên hành khách
- Hãng hàng không
- Mã chuyến bay
- Sân bay khởi hành (mã + tên)
- Sân bay đến (mã + tên)
- Giờ khởi hành
- Giờ hạ cánh
- Ngày bay
- Hành lý cho phép
- Booking ID
- Mã vé
- Tầng ghế (nếu có)
