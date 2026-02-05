# PHỤ LỤC 1: Thuyết minh giải pháp - Hệ thống Quản lý Suất ăn

Dựa trên mẫu [PHỤ LUC 1 thuyet minh giai phap.pdf](file:///g:/Chientest/PH%E1%BB%A4%20LUC%201%20thuyet%20minh%20giai%20phap.pdf), dưới đây là chi tiết thuyết minh giải pháp cho dự án Quản lý suất ăn.

---

## 1. Mục tiêu
Xây dựng hệ thống quản lý suất ăn công nghiệp hiện đại nhằm tập trung hóa dữ liệu đăng ký và tiêu thụ suất ăn theo thời gian thực. Hệ thống giúp tối ưu hóa quy trình từ khâu đăng ký của nhân viên đến khâu chuẩn bị của nhà bếp và kiểm soát thực tế tại cửa ăn, đảm bảo tính minh bạch, chính xác và giảm thiểu lãng phí thực phẩm.

## 2. Công nghe sử dụng
- **Frontend Framework:** Next.js 14+ (App Router) - Tăng cường hiệu năng và SEO, trải nghiệm mượt mà.
- **Styling:** Tailwind CSS kết hợp cấu hình Viettel Brand Theme - Đảm bảo thẩm mỹ chuyên nghiệp và đồng bộ.
- **Backend & ORM:** Node.js với Prisma ORM - Tương tác dữ liệu nhanh chóng, an toàn và dễ bảo trì.
- **Database:** PostgreSQL - Hệ quản trị cơ sở dữ liệu mạnh mẽ, tin cậy cho dữ liệu quy mô lớn.
- **Xác thực:** JWT & Auth Store - Bảo mật thông tin người dùng và phân quyền truy cập chặt chẽ.
- **Hạ tầng:** Docker Containerization - Dễ dàng triển khai và mở rộng trên các hệ thống Cloud hoặc On-premise.

## 3. Ưu điểm giải pháp
- **Số hóa toàn bộ quy trình:** Loại bỏ hoàn toàn giấy tờ và các phương thức đăng ký thủ công (Zalo, Excel).
- **Kiểm soát bằng QR Code:** Công nghệ quét mã giúp đối soát tức thời "Đúng người - Đúng suất", ngăn chặn việc ăn thừa hoặc đăng ký hộ.
- **Kitchen Board thời gian thực:** Giúp nhà bếp nắm bắt chính xác số lượng cần nấu ngay khi có thay đổi, tối ưu nguyên liệu.
- **Giao diện Responsive:** Tối ưu hóa cho cả smartphone (để nhân viên đăng ký/quét mã) và Desktop (để quản trị viên theo dõi).
- **Hệ thống báo cáo KPI:** Dashboard trực quan về chi phí, tỷ lệ bỏ bữa và hiệu suất vận hành, hỗ trợ ra quyết định nhanh chóng.

## 4. Sơ đồ hệ thống (Architecture Diagram)

```mermaid
graph TD
    User((Nhân viên)) -->|Đăng ký/Hủy| WebApp[Web Application - Next.js]
    Admin((Quản trị)) -->|Quản lý/Báo cáo| WebApp
    Kitchen((Nhà bên)) -->|Theo dõi số lượng| WebApp
    
    WebApp -->|API Requests| API[Backend Service]
    API -->|Query| DB[(PostgreSQL Database)]
    
    WebApp -->|Xác thực| QR[Module Quét mã QR]
    QR -->|Đối soát| API
```

## 5. Chi phí dự kiến triển khai

| Hạng mục | Số lượng | ĐVT | Ghi chú |
| :--- | :---: | :---: | :--- |
| Phát triển phần mềm (Webapp) | 1 | Hệ thống | Bao gồm các Module: Đăng ký, Quản trị, Nhà bếp, Báo cáo. |
| Thiết lập hạ tầng & Database | 1 | Gói | Cài đặt Docker, PostgreSQL, Backup dữ liệu. |
| Đào tạo & Chuyển giao | 1 | Gói | Tài liệu hướng dẫn sử dụng và đào tạo nhân sự. |
| **Tổng cộng** | | | **Tùy theo quy mô và yêu cầu tùy chỉnh thêm.** |
