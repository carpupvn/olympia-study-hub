# Olympia Study Hub

Trang ôn luyện tiếng Việt cho học sinh chuẩn bị thi Đường lên đỉnh Olympia. Giao diện thích ứng với điện thoại và máy tính, chạy dưới dạng trang tĩnh.

## Ngân hàng hiện có

| Môn | Số câu |
| --- | ---: |
| Lịch sử | 1.523 |
| Địa lý | 1.589 |
| Văn học | 1.574 |
| Nghệ thuật | 1.601 |
| Kinh tế | 1.529 |
| Xã hội | 1.670 |
| Toán | 1.098 |
| Khoa học | 1.077 |
| Tiếng Anh | 1.028 |
| Thời sự 2026 | 31 |
| **Tổng** | **12.720** |

Số liệu gồm câu nền và ngân hàng tải theo môn. Thời sự được giữ theo các sự kiện có nguồn. Một phần câu hỏi là bài luyện có tham số hoặc câu hỏi đối chiếu danh mục. Hãy dùng kết hợp với tư liệu đọc và sách giáo khoa. Việc kiểm tra tự động xác nhận cấu trúc dữ liệu, chưa xác nhận độc lập mọi đáp án.

## Cách học

- Thư viện cho phép tìm theo môn và chủ đề, xem đáp án và giải thích.
- Flashcard có lật thẻ, trộn thẻ và đánh dấu đã thuộc.
- Tư liệu theo chủ đề có ví dụ, câu hỏi tự kiểm tra và liên hệ giữa các môn.
- Thi thử mô phỏng bốn vòng, có đồng hồ và thí sinh ảo. Các bộ dự đoán phục vụ luyện tập độc lập.
- Người đăng nhập lưu kết quả và có thể luyện lại câu sai trên trình duyệt hiện tại.

Tiến độ lưu trên thiết bị và có thể mất khi xóa dữ liệu trình duyệt. Đồng hồ hoạt động khi trang còn mở. Dự án độc lập với chương trình truyền hình.

## Chạy tại máy

Chạy trang qua localhost (cần cho Web Crypto API):

```sh
npm run serve
```

Truy cập `http://127.0.0.1:4173`. Không cần cài thư viện.

## Cập nhật nội dung

- `data.js` chứa câu nền và thời sự.
- `content/banks/` chứa nội dung biên soạn theo môn. `content/facts/` và `content/generated/` chứa dữ liệu đầu vào đã lưu.
- `scripts/build-banks.cjs` tạo các tệp trong `banks/` và `bank-index.js` từ dữ liệu đầu vào.
- `study-notes.js` và `study-notes-extra.js` chứa tư liệu đọc.
- `materials/` chứa tài liệu Markdown và CSV toàn bộ ngân hàng.
- `forecast.js` chứa các bộ đề dự đoán.

Sau khi sửa dữ liệu, chạy:

```sh
npm run build:banks
npm run export
npm test
```

Ngân hàng được tải khi cần. Khi mở flashcard cho tất cả môn hoặc thi thử ngẫu nhiên, trang tải thêm các ngân hàng còn thiếu.

## GitHub Pages

Trong **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`. GitHub cung cấp địa chỉ trang sau khi triển khai.
## Tài khoản, tiến độ và giao diện

- Đăng nhập chỉ cần mật khẩu. Khách chỉ thấy trang thi thử và trang đăng nhập. Kết quả thi thử của khách chỉ tồn tại trong phiên hiện tại.
- Đăng nhập mở trang cá nhân, thống kê, lịch sử, cài đặt, thư viện và ngân hàng luyện tập.
- Mật khẩu được kiểm tra bằng PBKDF2-HMAC-SHA-256, salt ngẫu nhiên 16 byte và 150.000 vòng. Phiên đăng nhập được lưu trong cookie 30 ngày để lần sau không cần nhập lại mật khẩu; giới hạn 5 lần nhập sai trong 5 phút được lưu trong sessionStorage.
- Giao diện có chế độ theo hệ thống, sáng và tối. Lựa chọn được lưu bằng khóa olympia_theme.
- Cài đặt cho phép bật/tắt đọc câu hỏi thành tiếng và xóa tiến độ lưu trên thiết bị.
- Lượt thi khách không ghi lịch sử. Dữ liệu học của tài khoản được lưu cục bộ trong trình duyệt, không đồng bộ giữa các thiết bị.

## Giới hạn bảo mật

Olympia Study Hub là trang tĩnh. Mã xác thực, mã băm và cookie phiên đều do trình duyệt xử lý; cookie không có cờ HttpOnly và người dùng có thể đọc hoặc sửa logic bằng DevTools. Kiểm tra toàn vẹn chỉ phát hiện một số thay đổi đơn giản; không thể ngăn việc bỏ qua đăng nhập hoặc bảo vệ dữ liệu nhạy cảm. Không dùng tài khoản này cho dữ liệu riêng tư hay dịch vụ khác.

> Đây là công cụ học tập phi lợi nhuận. Hệ thống xác thực chỉ nhằm mục đích phân quyền sử dụng, không bảo vệ dữ liệu nhạy cảm. Vui lòng không chỉnh sửa mã nguồn.

## Cấu trúc mới

- config/auth.config.js: username, salt và PBKDF2 hash; không chứa mật khẩu rõ.
- js/auth.js, js/guard.js: phiên đăng nhập và chặn route.
- js/theme.js, css/theme.css: theme theo hệ thống, sáng/tối và biến màu.
- js/integrity.js, css/animations.css: cảnh báo can thiệp cơ bản và chuyển động giao diện.
- quick-notes.js, quick-study.js: thẻ kiến thức nhìn nhanh.
- round-data.js, round-practice.js: bộ câu luyện theo vòng, thời gian, điểm và gợi ý hình ảnh/video.
- media/: các đoạn minh họa tự vẽ dùng trong phần gợi ý.

Các bộ luyện mới bổ sung định dạng cho VCNV, Tăng tốc, Về đích và Tin học. Chúng chưa đạt các chỉ tiêu số lượng trong đặc tả (ví dụ 800 câu Tin học, 800 câu Tăng tốc và 600 câu Về đích). Nội dung hiện có là ngân hàng luyện tập, không thay thế việc đối chiếu sách giáo khoa hoặc nguồn chuyên môn.

## Chạy trang

Cần chạy qua localhost hoặc HTTPS để Web Crypto API hoạt động. Tại thư mục dự án, chạy npm run serve rồi mở http://127.0.0.1:4173. Trên GitHub Pages, mở trang HTTPS do GitHub cung cấp.
