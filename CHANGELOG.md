# V16.0 STABLE
- Kế thừa V15.3, giữ nguyên ID câu hỏi và khóa lưu trữ.
- Sửa tham số xác suất trong expandedPaper: tỷ lệ A 1–50%, B 2–100%; giữ đáp án 66,7%.
- Sửa giải thích khoảng cách từ gốc tọa độ đến mặt phẳng trong expandedPaper.
- Bổ sung kiểm tra kiểu dữ liệu lưu cục bộ, lịch sử và bài thi đang làm.
- Đồng nhất tên HTML và manifest; giữ ảnh/logo cũ.
- Tách CSS và JavaScript khỏi HTML; chưa tách các mô-đun nghiệp vụ để giảm rủi ro hồi quy.
- Thêm Service Worker và bộ nhớ đệm tài nguyên; cập nhật cache theo phiên bản.
- Bổ sung kiểm thử Node và kịch bản kiểm thử Chromium.
- Giữ nguyên cách chấm đáp án số chính xác (không tự nới sai số).
- Chưa kiểm chứng toàn bộ đáp án toán học, giao diện thiết bị và offline thực tế.

## V16.0.1 STABLE
- Nhúng CSS và JS vào index.html để tránh thiếu tệp khi triển khai.
- Tăng kích thước nút, cân đối bố cục, cập nhật cache PWA.
- Giữ nguyên logic và dữ liệu V16.0.

## V16.0.2
- Giao diện trung tính, thu gọn tiêu đề, giữ CSS/JS nội tuyến.
- Đổi cache PWA và thêm thông báo khi ứng dụng chưa khởi tạo.
