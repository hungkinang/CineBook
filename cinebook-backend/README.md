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
