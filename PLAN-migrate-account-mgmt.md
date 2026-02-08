# KẾ HOẠCH: Di chuyển Quản lý Tài khoản sang Portal

Di chuyển chức năng "Cấp tài khoản" (Account Provisioning) từ ứng dụng Quản lý Bữa ăn (Meal Management) sang Central Portal để tập trung hóa việc quản lý người dùng và kiểm soát truy cập.

## 📋 Trạng thái
- **Giai đoạn**: Hoàn thành (Giao diện Quản trị tập trung)
- **Agent chính**: `project-planner`
- **Agent hỗ trợ**: `backend-specialist`, `frontend-specialist`, `database-architect`

---

## 🏗️ Kiến trúc đề xuất (Cập nhật)

### 1. Central Portal (auth-service / portal-web)
- **[NÂNG CẤP]** Giao diện Quản lý Người dùng tại `/admin/users` (đã có sẵn khung, cần hoàn thiện logic gán quyền).
- **[QUY TRÌNH MỚI]** **Quản trị Quyền theo Ứng dụng**:
    1. Super Admin chọn một người dùng trong danh sách.
    2. Click vào biểu tượng "Gán quyền" (Key icon).
    3. Chọn Ứng dụng (ví dụ: `MEAL_MGT`) và gán Role tương ứng (ví dụ: `ADMIN_SYSTEM`, `HR`).
- **[MỚI]** Cấu hình **Super Admin**: Chỉ những người có `isSuperAdmin: true` mới thấy menu Quản trị này.
- **[CHỈNH SỬA]** Cập nhật **Schema DB**: Thêm các trường `employeeCode`, `department`, `position` vào model `User` để lưu trữ thông tin nhân sự tập trung.
- **[MỚI]** Token JWT sẽ chứa danh sách `appAccess` (mã ứng dụng và vai trò tương ứng) để các app tự động nhận diện.

### 2. Meal Management API
- **[CHỈNH SỬA]** Loại bỏ logic quản lý mật khẩu cục bộ.
- **[CHỈNH SỬA]** Cập nhật model `Account` để liên kết hoàn toàn qua `sharedUserId`.
- **[MỚI]** Cơ chế **Tự động đồng bộ**: Khi nhận token từ Portal, nếu Local Account chưa có thông tin `employeeCode`, `department`, v.v., sẽ tự động cập nhật từ dữ liệu trong Token (Lazy sync).
- **[XÓA]** Các route đăng nhập và cấp tài khoản cục bộ (`/api/accounts`).

### 3. Meal Management Web
- **[XÓA]** Menu Quản lý Tài khoản (`/accounts`) hiện tại.
- **[MỚI]** Chuyển hướng người dùng sang Portal khi cần quản lý tài khoản.

---

## 🗓️ Phân rã Công việc (Cập nhật)

| Task ID | Mô tả công việc | Agent đảm nhiệm | Kỹ năng yêu cầu |
|---------|-----------------|-----------------|-----------------|
| **T-001** | Cập nhật Schema Portal & Meal API để hỗ trợ thông tin nhân sự tập trung | `database-architect` | `prisma-expert` |
| **T-002** | Porting giao diện List/Create/Import từ Meal Web sang Portal Web | `frontend-specialist` | `nextjs-react-expert` |
| **T-003** | Xây dựng logic gán quyền App-specific Role trong Portal | `backend-specialist` | `api-patterns` |
| **T-004** | Cập nhật logic đồng bộ thông tin (Lazy sync) trong Meal API | `backend-specialist` | `clean-code` |
| **T-005** | Dọn dẹp mã nguồn cũ và thiết lập chuyển hướng | `code-archaeologist` | `clean-code` |

---

## ✅ Giai đoạn X: Xác minh (Verification)
- [x] Giao diện Quản lý trên Portal hiển thị đầy đủ thông tin (Mã NV, Phòng ban).
- [ ] Chức năng Import Excel trên Portal hoạt động chính xác. (Cần kiểm tra thêm)
- [x] Super Admin có thể gán quyền "Admin Nhà bếp" cho user ngay trên Portal.
- [x] User mới tạo trên Portal có thể đăng nhập vào app Meal và tự động có thông tin Profile.
