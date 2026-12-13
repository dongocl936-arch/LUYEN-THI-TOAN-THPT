# V30.0 FULL

- Ôn tổng hợp 20 câu theo lớp, ưu tiên tối đa 10 câu sai.
- Thêm mô hình hàm mũ và giá trị tuyệt đối.
- Sửa ba học liệu bị tách công thức bởi dấu |.
- Giữ nguyên ngân hàng, mã câu, khóa lưu trữ và đề thi.
- Chưa thẩm định toàn bộ nội dung hoặc kiểm thử thiết bị thật.

## V23.0 – Tối ưu hiệu năng

- Lập chỉ mục câu hỏi theo lớp và dạng; giữ thứ tự dữ liệu.
- Tính mẫu số tiến độ một lần.
- Lấy mẫu ngẫu nhiên không lặp bằng hoán vị từng phần, không sao chép toàn bộ ngân hàng.
- Giữ CSS/JS nội tuyến, khóa lưu trữ và chức năng V22.0.
- Chưa đo tốc độ trên điện thoại thực tế.

# V22.0

Bổ sung Phân tích học tập: lọc theo lớp, tỉ lệ đúng, độ bao phủ chủ đề, ưu tiên ôn và 10 điểm thi gần nhất. Ngưỡng 5 lượt, 60% và 80% là quy ước mô tả; không phải đánh giá chuẩn hóa. Giữ khóa lưu trữ và ngân hàng V21.0.

# V21.0 – Toán trực quan

Thêm mục Toán trực quan: hàm bậc hai, sin, đường thẳng, diện tích tích phân, đường tròn. Thanh trượt tham số, SVG nội tuyến, không API. Giữ nguyên dữ liệu V20.0.

# V20.0

Lộ trình cá nhân: chọn lớp, 5/10/20 câu, ưu tiên sổ sai và chủ đề chưa luyện hoặc dưới 80%. Gợi ý tính từ dữ liệu hiện có; không phải đánh giá chuẩn hóa. Giữ khóa lưu trữ cũ.

# V19.0
Mở Thi thử → Ma trận mã đề để xem phân bố. Tải toàn bộ tệp lên GitHub Pages. Không cần API.

# V18.0

Bổ sung 414 câu luyện theo 22 mẫu, có bộ lọc Bài tập mới V18.0. Giữ nguyên ID cũ và đề thi.

# V17.0

Bổ sung học liệu mở rộng cho 22 chủ đề: phương pháp, công thức, ví dụ và lỗi thường gặp. Giữ nguyên ngân hàng và khóa lưu trữ. Chưa đối chiếu đầy đủ từng yêu cầu cần đạt GDPT 2018.

# LT-TOAN-THPT V16.0 STABLE
Ứng dụng tự học Toán 10–12, không cần API trả phí.
## Triển khai GitHub Pages
1. Giải nén ZIP. Sao lưu repository hiện tại.
2. Tải toàn bộ nội dung thư mục giải nén (bao gồm assets, js) vào thư mục gốc repository hiện tại; không chỉ tải index.html.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Mở địa chỉ Pages sau khi triển khai. Giữ nguyên địa chỉ để giữ localStorage; xuất bản sao lưu tiến độ trước khi nâng cấp.
5. Sau lần tải trực tuyến thành công, thử mở lại khi mất mạng. Service Worker cần HTTPS hoặc localhost; không hoạt động khi mở file trực tiếp.
## Kiểm thử
Từ thư mục gốc: `node --check js/app.js`, `node --check sw.js`, `node tests/check-node.cjs`.
Kiểm thử trình duyệt tùy chọn: `python tests/check.py` (cần Playwright và Chromium tại /usr/bin/chromium).
Xem TEST-REPORT.txt. Không dùng ứng dụng để tổ chức kỳ thi cần bảo mật đáp án.

V16.0.1: index.html tự chứa CSS và JS. Tải index.html và sw.js cùng các tệp gốc lên GitHub. Khi sửa assets/app.css hoặc js/app.js cần đồng bộ lại nội dung nhúng trong index.html.

## Cập nhật V16.0.2
Thay index.html và sw.js cùng toàn bộ gói. Mở trang với ?v=1602 và Ctrl+F5. Không xóa dữ liệu trang nếu chưa sao lưu tiến độ.

V18.0: vào Luyện theo dạng → Nguồn câu hỏi → Bài tập mới V18.0. Kiểm thử trình duyệt chưa thành công; chưa xác nhận thiết bị thực tế.
