## Chạy bằng PowerShell

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-21'
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

Chạy lần đầu cần mạng để Maven tải thư viện. GET http://localhost:8080/api/health trả về thông tin dịch vụ và trạng thái UP. Các API khác mặc định bị chặn. Đặt SERVER_PORT nếu cần đổi cổng.


