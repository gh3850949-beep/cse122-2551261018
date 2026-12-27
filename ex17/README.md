# Bài tập HTML, CSS và JavaScript - Bài 17: Đăng ký tài khoản

## Mô tả

Biểu mẫu đăng ký tài khoản gồm họ tên, email, mật khẩu và xác nhận mật khẩu. JavaScript kiểm tra từng ô, báo lỗi ngay bên dưới ô nhập và chỉ cho gửi khi mọi ô hợp lệ.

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
  # mở http://localhost:8000/ex17/
  ```

- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để dùng biểu mẫu.

## Cấu trúc thư mục

```text
ex17/
├── css/
│   └── style.css
├── images/
│   └── page_illustration.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Quy tắc kiểm tra dữ liệu

- **Họ và tên:** không để trống, ít nhất 2 ký tự, tối đa 100 ký tự.
- **Email:** không để trống, có dạng tên@tên-miền, tối đa 254 ký tự, phần trước `@` tối đa 64 ký tự.
- **Mật khẩu:** không để trống, ít nhất 6 ký tự.
- **Xác nhận mật khẩu:** không để trống và phải giống mật khẩu.

## Tệp chính

- `index.html`: cấu trúc biểu mẫu và các vùng thông báo lỗi.
- `css/style.css`: giao diện, trạng thái lỗi, trạng thái hợp lệ và giao diện tối.
- `js/script.js`: kiểm tra dữ liệu, hiển thị thông báo và xử lý gửi biểu mẫu.

## Tác giả:
- Họ và tên : Vũ Thị Hương Giang
- TK Github: https://github.com/gh3850949-beep/cse122-2551261018
