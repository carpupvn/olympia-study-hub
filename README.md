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
- Đánh giá lưu kết quả và hỗ trợ luyện lại câu sai trên trình duyệt hiện tại.

Tiến độ lưu trên thiết bị và có thể mất khi xóa dữ liệu trình duyệt. Đồng hồ hoạt động khi trang còn mở. Dự án độc lập với chương trình truyền hình.

## Chạy tại máy

Mở `index.html` hoặc chạy:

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
