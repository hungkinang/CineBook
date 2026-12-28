# CineBook Backend

## Spring MVC và React

Spring MVC trả JSON cho ứng dụng React độc lập. Mã Java trong `src/main/java/vn/cinebook` được chia theo tầng.

- `controller` tiếp nhận HTTP và trả phản hồi.
- `service` xử lý nghiệp vụ và điều phối các repository.
- `model` chứa mô hình dữ liệu và các entity.
- `repository` dành cho truy vấn Spring Data JPA.
- `dto` dành cho dữ liệu API cần tách khỏi entity.
- `config` chứa cấu hình dùng chung và phân quyền.

Ví dụ `GET /api/health` đi qua `HealthController` và `HealthService` để trả `HealthStatus`. API này chỉ kiểm tra ứng dụng có phản hồi, không truy vấn cơ sở dữ liệu.

## Chạy bằng PowerShell

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

Chạy lần đầu cần mạng để Maven tải thư viện. GET http://localhost:8080/api/health trả về thông tin dịch vụ và trạng thái UP. Các API khác mặc định bị chặn. Đặt SERVER_PORT nếu cần đổi cổng.


