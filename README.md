Cài **JDK 21** và **Node.js 22.12+** kèm npm. Dự án có sẵn Maven Wrapper. Lần đầu chạy cần kết nối mạng để Maven và npm tải thư viện. Mở hai terminal PowerShell tại thư mục gốc của repo.

### 1. Khởi động backend

Nếu PowerShell chưa nhận JDK 21, đặt `JAVA_HOME` trong terminal thứ nhất theo đường dẫn cài đặt trên máy. Ví dụ:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
```

Trong cùng terminal, chạy:

```powershell
cd cinebook-backend
if (!(Test-Path .env)) { Copy-Item .env.example .env }
.\mvnw.cmd spring-boot:run
```

Profile `local` mặc định dùng H2 trong bộ nhớ. Bạn có thể chạy thử ngay mà chưa cần cài MySQL. Khi thấy `Started CineBookApplication`, giữ terminal này mở.

### 2. Khởi động frontend

Trong terminal thứ hai, chạy các lệnh sau khi cài đặt lần đầu. Những lần sau chỉ cần chạy `npm.cmd run dev` trong thư mục frontend.

```powershell
cd cinebook-frontend
npm.cmd ci
npm.cmd run dev
```

Mở **[http://localhost:5173](http://localhost:5173)**. Khi kết nối thành công, trang chủ hiển thị “Đã kết nối với máy chủ CineBook”.

Nếu chưa kết nối được, kiểm tra [API trạng thái](http://localhost:8080/api/health). Khi backend hoạt động, API trả về:

```json
{
  "service": "cinebook-backend",
  "status": "UP"
}
```

Hiện tại backend chỉ cho phép truy cập công khai `GET /api/health`. Các đường dẫn khác mặc định bị chặn.

### Đổi cổng backend

Vite chuyển tiếp các yêu cầu `/api` đến `http://localhost:8080`. Để đổi sang cổng 8081, làm như sau:

1. Đặt `SERVER_PORT=8081` trong `cinebook-backend/.env`.
2. Trong `cinebook-frontend`, nếu chưa có `.env.local`, sao chép `.env.example` thành `.env.local`. Đặt `API_TARGET=http://localhost:8081` trong `.env.local`.
3. Khởi động lại cả hai ứng dụng và nhấn **Kiểm tra lại** trên trang chủ.

## Cấu hình MySQL

Tạo cơ sở dữ liệu `cinebook`, sau đó chỉnh `cinebook-backend/.env` theo [tệp cấu hình mẫu](./cinebook-backend/.env.example).

- Đặt `SPRING_PROFILES_ACTIVE=mysql`.
- Kiểm tra `DB_URL` và điền `DB_USERNAME`, `DB_PASSWORD` của tài khoản MySQL.
- Khởi động lại backend. Giữ thông tin đăng nhập trong `.env` trên máy và không đưa mật khẩu vào Git.

## Kiểm thử và đóng gói

| Thư mục chạy lệnh | Lệnh PowerShell | Kết quả |
| --- | --- | --- |
| `cinebook-backend` | `.\mvnw.cmd test` | Kiểm tra phản hồi của API trạng thái và quyền truy cập. |
| `cinebook-backend` | `.\mvnw.cmd package` | Chạy kiểm thử và tạo tệp JAR trong `target/`. |
| `cinebook-frontend` | `npm.cmd run build` | Tạo bản frontend để triển khai trong `dist/`. |

## Triển khai frontend

Phục vụ nội dung thư mục `cinebook-frontend/dist/` bằng máy chủ web. Cấu hình máy chủ chuyển tiếp các yêu cầu `/api/` đến backend và trả về `index.html` cho các tuyến giao diện của React Router. Giữ khóa bí mật và mật khẩu ở backend vì người dùng có thể xem mã frontend trên trình duyệt.


## Sơ đồ hệ thống

### Sơ đồ cơ sở dữ liệu (ERD)

[![ERD CineBook gồm 21 bảng và các quan hệ giữa chúng](./docs/image/erd.png)](./docs/image/erd.png)

### Sơ đồ hoạt động đặt vé trực tuyến

[![Quy trình chọn ghế, giữ ghế trong 5 phút, thanh toán và nhận vé có mã vạch qua email](./docs/image/dat-ve.png)](./docs/image/dat-ve.png)
