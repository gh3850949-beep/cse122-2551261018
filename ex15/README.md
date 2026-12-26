# Bài tập HTML, CSS và JavaScript - Bài 15: Máy tính bỏ túi

## Mô tả

Trang ứng dụng máy tính bỏ túi với màn hình hiển thị phép tính và kết quả, bàn phím số, các phép toán cơ bản (`+`, `−`, `×`, `÷`, `%`), dấu ngoặc và nút xóa bằng JavaScript.

## Minh họa

![Ảnh minh họa](images/page_illustration.png)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy bằng web server cục bộ (cần Python 3):** Chạy lệnh sau tại thư mục gốc repository:

  ```bash
  python -m http.server 8000
  # mở http://localhost:8000/ex15/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để sử dụng máy tính bỏ túi.

## Phím tắt

- `0`–`9`, `.`: nhập số và dấu chấm.
- `+`, `-`, `*`, `/`, `%`: các phép toán.
- `(`, `)`: dấu ngoặc.
- `Enter` hoặc `=`: tính kết quả.
- `Backspace`: xóa ký tự cuối.
- `Escape` hoặc `C`: xóa hết.

## Tệp chính

- `index.html`: cấu trúc màn hình hiển thị và bàn phím máy tính.
- `css/style.css`: giao diện, bố cục lưới bàn phím và kiểu dáng nút bấm.
- `js/script.js`: xử lý nhập liệu, phép tính và hiển thị kết quả.

## Công nghệ sử dụng

- `HTML5`: Xây dựng cấu trúc giao diện máy tính.
- `CSS3`: Thiết kế bố cục, màu sắc và hiệu ứng nút bấm.
- `JavaScript`: Xử lý logic tính toán và sự kiện người dùng.

## Tác giả 
- Họ và tên : Vũ Thị Hương Giang
- TK Github: https://github.com/gh3850949-beep/cse122-2551261018

