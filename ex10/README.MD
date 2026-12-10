# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

Sinh viên: Họ tên: Vũ Thị Hương Giang – MSSV: 2551261018 – **Môn:** CSE122
Công nghệ: HTML5, CSS3 (không dùng thư viện)
Cấu trúc:** `index.html` (nội dung), `css/style.css` (giao diện)

 Bố cục
Thẻ biểu mẫu `<article class="the-form">` gồm 2 phần:
- **Phần đầu (`header`):** tiêu đề "Liên hệ với chúng tôi" và dòng mô tả ngắn.
- **Biểu mẫu (`form`):** Họ và tên, Email, Số điện thoại, Chủ đề (danh sách chọn), Nội dung, ô đồng ý nhận email, nút Gửi liên hệ và Nhập lại.

Kỹ thuật HTML5 / CSS
- Dùng đúng kiểu ô nhập: `type="text"`, `type="email"`, `type="tel"`, `<select>`, `<textarea>`, `type="checkbox"`.
- Mỗi `<label for="...">` gắn với `id` của ô nhập tương ứng.
- Thẻ form rộng 660px, căn giữa bằng `margin: 0 auto`, bo góc `border-radius: 12px`, viền mờ bằng `box-shadow: inset`.
- Form xếp dọc bằng Flexbox (`flex-direction: column`, `gap: 16px`).
- Các dòng 2 ô nhập dùng CSS Grid (`.dong-2-cot`: `grid-template-columns: 1fr 1fr`).
- Ô nhập rộng 100%, viền `#D1D5DB`, bo góc 6px. Nút Gửi màu chủ đạo, nút Nhập lại nền xám `#e2e8f0`.
- Màu chủ đạo: `#0f766e`.

 Cách chạy
Mở `index.html` bằng trình duyệt, hoặc dùng Live Server trong VS Code.
