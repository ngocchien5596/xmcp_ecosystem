# GUIDE-mobile-testing

> **Goal**: Enable testing of the local development application on physical mobile devices (iOS/Android) connected to the same WiFi network.

## 1. Prerequisites
-   **PC/Laptop** running the project.
-   **Mobile Device** (iPhone or Android).
-   **Same WiFi Network**: Both devices MUST be connected to the exact same WiFi.

## 2. Step-by-Step Instructions

### Step 1: Find your PC's Local IP Address
You need the internal IP address of your computer assigned by the router.

*   **Windows**:
    1.  Open **Command Prompt** (cmd) or **PowerShell**.
    2.  Type `ipconfig` and press Enter.
    3.  Look for **IPv4 Address** under your active connection (Wi-Fi or Ethernet).
    4.  *Example*: `192.168.1.5` or `192.168.0.101`.

*   **macOS / Linux**:
    1.  Open Terminal.
    2.  Type `ifconfig | grep "inet " | grep -v 127.0.0.1`.
    3.  Look for the IP like `192.168.x.x`.

### Step 2: Configure Proxy URL (CRITICAL UPDATE)
We have enabled a "Proxy Mode" so you only need to connect to port 3000.

1.  Open file: `apps/web/.env.local`
2.  Change `NEXT_PUBLIC_API_URL` to use your IP but with **PORT 3000** (Frontend Port).
    *   **Before**: `NEXT_PUBLIC_API_URL=http://localhost:4000/api`
    *   **After**: `NEXT_PUBLIC_API_URL=http://<YOUR_IP>:3000/api`
    *   *Example*: `NEXT_PUBLIC_API_URL=http://192.168.1.5:3000/api`

> **Note**: Do NOT use port 4000. Use 3000. Next.js will verify the IP and forward requests to the backend for you. This bypasses many connection errors.

### Step 3: Run Servers on Network
You need to expose Frontend to the network.

*   **Frontend (Next.js)**:
    1.  **Restart the server** (Ctrl+C then run again) for config changes to apply.
    2.  Run: `npm run dev -- -H 0.0.0.0`
    3.  Logs should show: `Ready on http://0.0.0.0:3000`

*   **Backend (API)**:
    1.  Just ensure it is running (`npm run start` or similar).

### Step 4: Access on Mobile
1.  Open Chrome/Safari on your phone.
2.  Type the IP address from Step 1, followed by port `:3000`.
    *   *URL*: `http://192.168.1.5:3000`
3.  Login and test functionality.

## 3. Troubleshooting

### "Site can't be reached" (Connection timed out)
Usually blocked by **Windows Firewall**.
*   **Fix**:
    1.  Search "Firewall & network protection" on Windows.
    2.  Select active network (Private/Public).
    3.  Turn **OFF** "Microsoft Defender Firewall".
    4.  Try again. (Remember to turn it back ON later).

---

# HƯỚNG DẪN-mobile-testing (Tiếng Việt)

> **Mục tiêu**: Cho phép kiểm thử ứng dụng đang chạy cục bộ (local) trên thiết bị di động thật (iOS/Android) thông qua Proy Port 3000.

## 1. Yêu cầu tiên quyết
-   **Máy tính**: Đang chạy dự án Meal Management.
-   **Điện thoại**: iPhone hoặc Android.
-   **Cùng mạng WiFi**: Cả hai thiết bị BẮT BUỘC phải kết nối vào cùng một mạng WiFi.

## 2. Hướng dẫn từng bước

### Bước 1: Tìm địa chỉ IP nội bộ của máy tính
Đây là địa chỉ IP mà router cấp cho máy tính của bạn.

*   **Trên Windows**:
    1.  Mở **Command Prompt** (cmd) hoặc **PowerShell**.
    2.  Gõ lệnh `ipconfig` và nhấn Enter.
    3.  Tìm dòng **IPv4 Address** (thường ở mục Wireless LAN adapter Wi-Fi).
    4.  *Ví dụ*: `192.168.1.5` hoặc `192.168.0.101`.

### Bước 2: Cấu hình địa chỉ Proxy (CẬP NHẬT QUAN TRỌNG)
Chúng ta sẽ dùng cơ chế Proxy qua cổng 3000 để tránh lỗi chặn kết nối vào cổng 4000.

1.  Mở file: `apps/web/.env.local`
2.  Sửa dòng `NEXT_PUBLIC_API_URL` thành IP bạn tìm được ở Bước 1, nhưng dùng **PORT 3000**.
    *   **Trước**: `NEXT_PUBLIC_API_URL=http://localhost:4000/api`
    *   **Sau**: `NEXT_PUBLIC_API_URL=http://192.168.1.5:3000/api` (Thay 192.168.1.5 bằng IP của bạn)

> **Lưu ý**: Dùng cổng **3000**, KHÔNG dùng 4000. Web sẽ tự chuyển tiếp yêu cầu sang Backend giúp bạn.

### Bước 3: Chạy Server để Cho phép kết nối ngoài

1.  **QUAN TRỌNG**: Bạn phải **Tắt và Bật lại server Frontend** thì thay đổi ở Bước 2 mới có hiệu lực.
2.  Chạy lệnh: `npm run dev -- -H 0.0.0.0`
3.  Backend API cứ để chạy bình thường.

### Bước 4: Truy cập trên điện thoại
1.  Mở trình duyệt (Chrome/Safari) trên điện thoại.
2.  Nhập địa chỉ IP ở Bước 1, thêm đuôi `:3000`.
    *   *Ví dụ*: `http://192.168.1.5:3000`
3.  Đăng nhập và dùng thử.

## 3. Khắc phục sự cố

### Lỗi "Không thể truy cập trang web" (Connection timed out)
Do **Tường lửa Windows (Firewall)** chặn.
*   **Cách sửa**:
    1.  Tìm kiếm "Firewall & network protection".
    2.  Chọn mạng đang dùng.
    3.  Tạm thời **TẮT (OFF)** mục "Microsoft Defender Firewall".
