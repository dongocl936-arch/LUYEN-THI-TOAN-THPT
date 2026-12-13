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
