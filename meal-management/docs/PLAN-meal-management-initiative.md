# Nội dung Sáng kiến: Hệ thống Quản lý Suất ăn Tự động

Dựa trên mẫu đơn đăng ký sáng kiến [BM.01_Don_Dang_Ky_SK.pdf](file:///g:/Chientest/BM.01_Don_Dang_Ky_SK.pdf), dưới đây là nội dung chi tiết đề xuất cho sáng kiến Quản lý suất ăn đang triển khai.

---

## 1. Tên sáng kiến
**Hệ thống số hóa và quản lý tập trung suất ăn công nghiệp tích hợp QR Code.**

## 2. Lĩnh vực áp dụng
- [x] Quản lý, hỗ trợ

## 3. Mô tả giải pháp

### 3.1. Tình trạng hiện tại (Nhược điểm)
- **Hình thức đăng ký:** Thủ công qua Zalo, bảng biểu Excel hoặc giấy tờ, dễ sai sót và nhầm lẫn số lượng.
- **Kiểm soát thực tế:** Nhân viên nhà bếp khó đối soát chính xác ai đã ăn, ai chưa, dẫn đến tình trạng thất thoát hoặc thừa/thiếu suất ăn (Food Waste).
- **Thanh toán & Quyết toán:** Tính toán chi phí ăn hàng tháng cho từng phòng ban mất nhiều thời gian, phụ thuộc vào việc tổng hợp dữ liệu rời rạc.
- **Báo cáo:** Thiếu dữ liệu trực quan theo thời gian thực để Ban lãnh đạo theo dõi chi phí và hiệu quả vận hành bếp ăn.

### 3.2. Nội dung giải pháp đề nghị
Xây dựng nền tảng Web-app quản lý suất ăn toàn diện với các module chính:
1. **Module Đăng ký:** Nhân viên chủ động đăng ký/hủy suất ăn (LUNCH/DINNER) qua giao diện lịch trực quan (Calendar UI). Tích hợp tính năng "Đăng ký nhanh" theo mẫu.
2. **Module Kitchen Board (Bảng điện tử nhà bếp):** Hiển thị tổng số suất ăn cần chuẩn bị theo thời gian thực, giúp nhà bếp chủ động kế hoạch nấu nướng.
3. **Module Check-in QR Code:** Xác thực nhân viên tại bếp ăn bằng mã QR cá nhân, đảm bảo đúng người, đúng suất và ngăn chặn đăng ký hộ/ăn thừa.
4. **Module Quản trị (Admin):** Quản lý linh hoạt danh mục phòng ban, chức vụ, giá ăn theo từng thời điểm và cấu hình thời gian chốt sổ (Cut-off time).
5. **Module Báo cáo (Analytics):** Tự động tổng hợp và Dashboard trực quan về số lượng suất ăn, tỷ lệ bỏ lỡ (Skipped), tổng chi phí theo ngày/tháng/phòng ban.

### 3.3. Mục đích
- Số hóa 100% quy trình đăng ký và kiểm soát ăn uống.
- Tối ưu hóa chi phí vận hành bếp ăn thông qua việc dự báo chính xác số lượng.
- Tăng cường tính minh bạch và công bằng trong việc thụ hưởng phúc lợi của nhân viên.

### 3.4. Điểm khác biệt & Sáng tạo
- **Xác thực tức thời:** Thay thế việc ký nhận bằng quét mã QR, dữ liệu đồng bộ ngay lập tức về hệ thống.
- **Cảnh báo sớm:** Hệ thống tự động ngăn chặn việc đăng ký sau giờ quy định (ví dụ sau 16:00 cho ngày mai).
- **Giao diện Premium:** Thiết kế theo phong cách Viettel Theme (Aesthetic UI) mang lại trải nghiệm hiện đại, chuyên nghiệp.

## 4. Hiệu quả dự kiến (Giá trị làm lợi)
- **Tiết kiệm thời gian:** Giảm 90% thời gian tổng hợp báo cáo và đối soát hàng tháng của bộ phận Hành chính/Kế toán.
- **Giảm lãng phí:** Kỳ vọng giảm 10-15% chi phí thực phẩm dư thừa do có số lượng chính xác trước giờ nấu.
- **Nâng cao trải nghiệm:** Nhân viên thuận tiện hơn trong việc quản lý chế độ ăn cá nhân ngay trên smartphone.

---

## Kế hoạch triển khai (Task Breakdown)
1. [x] Nghiên cứu quy trình và thiết kế Database.
2. [x] Xây dựng UI/UX theo nhận diện thương hiệu Viettel.
3. [x] Triển khai tính năng Đăng ký & Lịch biểu.
4. [x] Phát triển module Kitchen Board & QR Check-in.
5. [x] Hoàn thiện hệ thống Báo cáo & Cấu hình giá.
6. [ ] Kiểm thử diện hẹp (Beta Test).
7. [ ] Triển khai chính thức.
