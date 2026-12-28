# CineBook Frontend

React, Vite, Bootstrap 5 và React Router. Dùng Node.js 22.12+ hoặc bản mới hơn tương thích Vite 7.

```powershell
npm.cmd ci
npm.cmd run dev
```

Mở http://localhost:5173 sau khi chạy backend. Trang đầu kiểm tra GET /api/health và có nút thử lại. Vite chuyển tiếp /api đến http://localhost:8080. Có thể sao chép .env.example thành .env.local rồi đổi API_TARGET và khởi động lại Vite.

- src/main.jsx khai báo các tuyến giao diện.
- src/pages/Home.jsx hiển thị trạng thái kết nối.
- src/api/client.js cấu hình Axios dùng chung.
- src/styles.css chứa kiểu giao diện bổ sung.

Chạy npm.cmd run build để tạo dist. Khi triển khai, cấu hình máy chủ web chuyển tiếp /api đến backend và phục vụ index.html cho các đường dẫn React Router. Không đặt khóa bí mật trong mã frontend.
