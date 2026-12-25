# Olympia Study Hub

Trang web tĩnh tiếng Việt để ôn kiến thức tổng hợp cho học sinh chuẩn bị thi Đường lên đỉnh Olympia. Giao diện thích ứng với điện thoại và máy tính.

## Tính năng

- 80 câu hỏi có đáp án, giải thích và 10 nhóm kiến thức. Các môn lịch sử, địa lý, văn học, nghệ thuật, kinh tế và xã hội được ưu tiên.
- Flashcard có lật thẻ, trộn thẻ và đánh dấu đã thuộc hoặc cần ôn.
- Thư viện tóm tắt theo chủ đề, tìm kiếm, trắc nghiệm theo môn và tải tài liệu.
- Thời sự 2026 có nguồn tham khảo trực tiếp cho từng sự kiện.
- Thi thử bốn vòng với MC, ba thí sinh ảo, đồng hồ, đoán từ khóa và Ngôi sao may mắn.
- Đồng hồ tập trung với các mốc 25, 5, 45 phút hoặc thời lượng tùy chọn.
- Đánh giá sau phiên, lưu lịch sử và luyện lại câu sai trên trình duyệt.

Thi thử sử dụng luật giản lược cho việc tự luyện. Đây là dự án độc lập, không thuộc chương trình truyền hình. Tiến độ chỉ lưu trên trình duyệt hiện tại và có thể mất khi xóa dữ liệu trình duyệt. Đồng hồ hoạt động khi trang còn mở.

## Chạy tại máy

Mở `index.html` bằng trình duyệt hoặc dùng Python 3:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Truy cập `http://127.0.0.1:4173`. Không cần cài thư viện.

## GitHub Pages

Kho này phục vụ trực tiếp các tệp ở thư mục gốc. Trong **Settings → Pages**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, rồi lưu. GitHub sẽ cung cấp địa chỉ trang sau khi triển khai.

## Nội dung và bảo trì

- `data.js` chứa câu hỏi, đáp án, giải thích và nguồn thời sự. Nội dung có tham khảo bản nháp do DeepSeek hỗ trợ và được biên tập cho bộ ôn.
- `notes.js` chứa các tóm tắt kiến thức theo môn.
- `materials/` chứa tài liệu Markdown và ngân hàng CSV dùng được với bảng tính.
- `app.js`, `styles.css` và `peak.svg` tạo giao diện và tương tác.

Sau khi sửa dữ liệu, chạy:

```sh
npm run export
npm test
```

Thời sự là bộ sự kiện cố định được biên soạn cho năm 2026. Hãy cập nhật nguồn và nội dung khi sang năm mới. Các câu hỏi là tài liệu tự luyện, nên đối chiếu sách giáo khoa và nguồn chính thức khi cần.
